import { siteConfig } from "@/lib/site";

/**
 * Site-wide structured data, rendered once from the root layout.
 *
 * Source of truth: alchemy-marketing-plan/15-ai-visibility.md sections 3 and 3b
 * (decided 26 Oct 2026). Rules from that brief:
 * - One public postal address everywhere: the registered office in Cardiff.
 *   Never the old Hatherleigh Place address or a home address.
 * - Every fact here must also be visible on the site (footer, homepage, about).
 *   No ratings, reviews, prices, opening hours or geo coordinates.
 * - The Google Business Profile is a service-area business with its address
 *   hidden, so it never shows International House on the map. This schema
 *   carries the registered office as the postal address only.
 *
 * Not included yet, on purpose:
 * - foundingDate: no page says when the studio started.
 */

const organizationId = `${siteConfig.url}/#organization`;
const businessId = `${siteConfig.url}/#business`;
const logo = `${siteConfig.url}/alchemy-logo-dark.svg`;

const sameAs = [
  "https://www.linkedin.com/company/alchemy-branding-studio",
  "https://www.instagram.com/alchemybrandingstudio",
  "https://www.facebook.com/alchemybrandingstudio",
  "https://www.youtube.com/@alchemybrandingstudio",
  "https://clutch.co/profile/alchemy-branding-studio",
  "https://www.designrush.com/agency/profile/alchemy-branding-studio",
  "https://www.brandtoscale.co.uk",
  // Google Business Profile (share link from the profile, 26 Oct 2026).
  "https://share.google/hnY5QJ4JKMvmJpVjN",
  // Alchemy marketing TikTok (run by Jess).
  "https://www.tiktok.com/@jessalchemy",
];

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: "International House, 10 Churchill Way",
  addressLocality: "Cardiff",
  postalCode: "CF10 2HE",
  addressCountry: "GB",
};

/**
 * The areas the studio serves. One list, used by the site-wide
 * ProfessionalService entry below and by every page-level Service entry
 * (see serviceSchema), so a service page cannot claim a different patch from
 * the business it belongs to.
 */
export const serviceAreas = [
  { "@type": "City", name: "Abergavenny" },
  { "@type": "AdministrativeArea", name: "Monmouthshire" },
  { "@type": "City", name: "Cardiff" },
  { "@type": "City", name: "Newport" },
  { "@type": "AdministrativeArea", name: "Torfaen" },
  { "@type": "AdministrativeArea", name: "Blaenau Gwent" },
  { "@type": "AdministrativeArea", name: "Caerphilly" },
  { "@type": "AdministrativeArea", name: "Vale of Glamorgan" },
  { "@type": "AdministrativeArea", name: "Rhondda Cynon Taf" },
  { "@type": "AdministrativeArea", name: "Bridgend" },
  { "@type": "City", name: "Swansea" },
  { "@type": "Place", name: "South West England" },
  { "@type": "Place", name: "South Wales" },
  { "@type": "AdministrativeArea", name: "Wales" },
  { "@type": "Country", name: "United Kingdom" },
];

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: siteConfig.name,
      legalName: "Alchemist Palace Ltd",
      url: `${siteConfig.url}/`,
      logo,
      image: logo,
      email: siteConfig.email,
      telephone: siteConfig.phoneE164,
      address: postalAddress,
      founder: [
        {
          "@type": "Person",
          name: "Jess Morgan",
          jobTitle: "Co-founder & Strategy Director",
        },
        {
          "@type": "Person",
          name: "Dave Morgan",
          jobTitle: "Co-founder & Operations Director",
        },
      ],
      sameAs,
    },
    {
      "@type": "ProfessionalService",
      "@id": businessId,
      name: siteConfig.name,
      url: `${siteConfig.url}/`,
      logo,
      image: logo,
      email: siteConfig.email,
      telephone: siteConfig.phoneE164,
      address: postalAddress,
      areaServed: serviceAreas,
      parentOrganization: { "@id": organizationId },
    },
  ],
};

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escape "<" so no string in the data can close the script tag early.
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/**
 * Page-level structured data. The site-wide graph above is rendered once from
 * the root layout; these are for a single page to render for itself, with
 * <PageJsonLd data={...} />.
 */

/**
 * A Service entry for a service page. Minimal on purpose, like the graph
 * above: what is sold, who sells it, and where. The provider points at the
 * site-wide Organization by @id and repeats its name, so the entry still reads
 * correctly on its own. No price, rating or review markup.
 */
export function serviceSchema({
  name,
  serviceType,
  path,
  description,
}: {
  name: string;
  serviceType?: string;
  /** Local path with a leading slash, e.g. "/rebranding-agency". */
  path: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: serviceType ?? name,
    url: `${siteConfig.url}${path}`,
    description,
    provider: {
      "@type": "Organization",
      "@id": organizationId,
      name: siteConfig.name,
      url: `${siteConfig.url}/`,
    },
    areaServed: serviceAreas,
  };
}

/** FAQPage for a list of questions that are visible on the same page. */
export function faqPageSchema(faqs: ReadonlyArray<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function PageJsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
