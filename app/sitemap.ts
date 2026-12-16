import type { MetadataRoute } from "next";

import { client } from "@/sanity/lib/client";

/**
 * Dynamic sitemap. Replaces the `next-sitemap` postbuild step, which could only
 * regenerate when the site was rebuilt, so anything published in Sanity after
 * the last deploy never appeared. Verified 10 Aug 2026: the 28 July post and
 * seven case studies were live but missing from /sitemap.xml.
 *
 * It renders on every request (see `dynamic` below), so a publish shows up
 * at once without relying on the webhook.
 *
 * Queries, route prefixes, priorities and changefreq values are reproduced
 * exactly from the old next-sitemap.config.js. The site has earned search
 * equity that we are deliberately preserving, so the only intended difference
 * in output is that stale entries are gone and new ones appear.
 */
// Rendered on every request. On 16 Dec 2026 the live sitemap was still the
// copy built at the 10 Dec deploy: neither the hourly revalidate nor the
// publish webhook's revalidatePath("/sitemap.xml") had refreshed it, so the
// 11 Dec post was missing. Crawlers fetch this rarely and it is two small
// Sanity queries, so rendering it fresh each time costs nothing that matters.
export const dynamic = "force-dynamic";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://alchemybranding.studio";

/**
 * Static routes, previously discovered by next-sitemap from the build output.
 * Priorities match the old `transform` map; anything unlisted there defaulted
 * to 0.7.
 *
 * Deliberately excluded, matching the old `exclude` array: /studio, /api,
 * /portal, /motion, /holding, /holding-static, /projects, /opengraph-image,
 * /free-brand-audit-for-smes/thank-you and /contact/confirmation.
 *
 * Not included: /free-brand-audit-for-smes. The audit was retired on
 * 4 September 2026, the page is deleted and the URL 308s to
 * /brand-strategy-workshop, which is in the sitemap in its own right.
 *
 * Also excluded, and new: /apple-icon.png and /icon.svg. next-sitemap listed
 * them as pages because files in app/ become routes. They are assets.
 *
 * Not included: /packages. It is a 301 to /services and was never in the
 * sitemap.
 */
const STATIC_ROUTES: ReadonlyArray<{ path: string; priority: number }> = [
  { path: "/", priority: 1.0 },
  { path: "/services", priority: 0.9 },
  { path: "/portfolio", priority: 0.9 },
  { path: "/about", priority: 0.8 },
  { path: "/contact", priority: 0.8 },
  { path: "/custom-proposal-design", priority: 0.8 },
  { path: "/news", priority: 0.8 },
  // Commercial service pages. The workshop page carries the largest non-brand
  // query on the site, so it sits with /services rather than at the 0.7 default.
  { path: "/brand-strategy-workshop", priority: 0.9 },
  { path: "/brand-strategy-consultant", priority: 0.8 },
  { path: "/roundtable", priority: 0.6 },
  { path: "/website-design", priority: 0.8 },
  { path: "/brand-identity", priority: 0.8 },
  { path: "/animation", priority: 0.7 },
  { path: "/rebranding-agency", priority: 0.8 },
  { path: "/branding-services-cardiff", priority: 0.7 },
  { path: "/cookie-policy", priority: 0.7 },
  { path: "/environmental-policy", priority: 0.7 },
  { path: "/privacy-policy", priority: 0.7 },
];

/**
 * Blog slugs that next.config.ts redirects elsewhere. A URL that redirects must
 * never be in the sitemap. These posts were meant to be unpublished on
 * 17 Aug 2026, but Search Console found `our-new-website-is-live` still listed
 * on 25 Nov 2026 because its Sanity document was still published. Listing them
 * here keeps them out of the sitemap whatever state Sanity is in. When you add
 * a root-level redirect for a post's slug in next.config.ts, add it here too.
 */
const REDIRECTED_BLOG_SLUGS = [
  "our-new-website-is-live",
  "why-we-dogs-are-the-best-office-companions",
];

// Verbatim from next-sitemap.config.js, plus the redirected-slug exclusion.
const BLOG_QUERY = `*[_type == "blogPost" && defined(slug.current) && defined(publishedAt) && !(slug.current in $redirected)] {
  "slug": slug.current,
  "lastmod": coalesce(_updatedAt, publishedAt)
}`;

const CASE_STUDY_QUERY = `*[_type == "caseStudy" && defined(slug.current)] {
  "slug": slug.current,
  "lastmod": coalesce(_updatedAt, publishedAt)
}`;

type SanityRoute = { slug: string; lastmod: string | null };

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map(
    ({ path, priority }) => ({
      url: new URL(path, SITE_URL).toString(),
      lastModified: now,
      changeFrequency: "weekly",
      priority,
    }),
  );

  try {
    const [posts, caseStudies] = await Promise.all([
      client.fetch<SanityRoute[]>(BLOG_QUERY, {
        redirected: REDIRECTED_BLOG_SLUGS,
      }),
      client.fetch<SanityRoute[]>(CASE_STUDY_QUERY),
    ]);

    const contentEntries: MetadataRoute.Sitemap = [
      ...(posts ?? []).map((p) => ({
        url: new URL(`/${p.slug}`, SITE_URL).toString(),
        lastModified: p.lastmod ? new Date(p.lastmod) : now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
      ...(caseStudies ?? []).map((c) => ({
        url: new URL(`/project/${c.slug}`, SITE_URL).toString(),
        lastModified: c.lastmod ? new Date(c.lastmod) : now,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    ];

    return [...staticEntries, ...contentEntries];
  } catch (err) {
    // Same posture as the old config: degrade to static-only rather than
    // failing. An empty sitemap would tell Google the site has been emptied,
    // which is far worse than one that is temporarily short.
    console.warn(
      "[sitemap] Sanity fetch failed, serving static routes only:",
      err instanceof Error ? err.message : err,
    );
    return staticEntries;
  }
}
