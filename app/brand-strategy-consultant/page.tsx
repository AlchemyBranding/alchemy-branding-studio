import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import Button from "@/components/Button";
import FinalCTA from "@/components/home/FinalCTA";
import WorkGrid from "@/components/home/WorkGrid";
import {
  PageJsonLd,
  faqPageSchema,
  serviceSchema,
} from "@/components/JsonLd";
import Reveal from "@/components/motion/Reveal";
import StaggeredList from "@/components/motion/StaggeredList";
import { indexableRobots } from "@/lib/seo";
import { bookingHref, siteConfig } from "@/lib/site";
import {
  GOOGLE_REVIEWS_URL,
  workshopReviews,
} from "@/lib/workshop-reviews";
import { safeFetch } from "@/sanity/lib/fetch";
import {
  caseStudiesBySlugsQuery,
  type FeaturedCaseStudy,
} from "@/sanity/lib/queries";

/**
 * Commercial page for the "brand strategy consultant" query cluster. Copy is
 * word for word from
 * alchemy-marketing-plan/work/website/2026-12-10-claude-code-job-consultancy-page-and-cardiff-links.md
 * (approved by Dave 25 Nov 2026, prices removed 7 Dec). Change the copy there
 * first, then here.
 *
 * Built from the same sections and components as /brand-strategy-workshop,
 * with one deliberate difference: the hero. AGENTS.md rules that hero shapes
 * must not converge, and every hero so far sits on Dusk: full-bleed photo
 * (/brand-strategy-workshop, /branding-services-cardiff), media column
 * (/brand-identity), floating object (/website-design), centred type
 * (/rebranding-agency) and portrait card (/roundtable). This is the only one
 * on Dawn, type-led, with Jess as a round byline portrait beside the location
 * line, because the page sells a person's judgement rather than a deliverable.
 *
 * PRICE RULE: the only figure on this page is the workshop range. Guide and
 * Partner retainer prices are private (proposals only, never on the website),
 * and no price goes in the title, meta description, H1, hero or schema.
 *
 * Imagery: Jess only. She leads every workshop and is the consultant; never
 * Dave.
 */
const PATH = "/brand-strategy-consultant";
const TITLE = "Brand Strategy Consultant | Alchemy Branding Studio";
const DESCRIPTION =
  "Brand strategy consultancy for UK SMEs. Jess Morgan sets your positioning and growth direction, then helps your team deliver it. Based in South Wales.";
const CANONICAL = `${siteConfig.url}${PATH}`;
const OG_IMAGE = `${siteConfig.url}/opengraph-image`;

/**
 * Written out rather than run through getPageMetadata, like
 * /rebranding-agency: the root layout's title template appends "| Alchemy",
 * and this title is specified in full, so it has to be `absolute`.
 */
export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  robots: indexableRobots,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    siteName: siteConfig.name,
    images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

/** Same range as /brand-strategy-workshop. Keep the two in step. */
const WORKSHOP_PRICE_DISPLAY = "£2,000 to £5,000 plus VAT";

const AQUALOGIC_SLUG = "aqualogic-brand-strategy-live-brand-portal";

const familiar = [
  "Plenty of marketing activity, no direction behind it.",
  "Sales and marketing telling different stories.",
  "A good business that nobody outside your network has heard of.",
  "You've outgrown the founder holding it all in their head.",
];

const steps: { title: string; detail: string; href?: string; jess?: boolean }[] =
  [
    {
      title: "Clarity Call.",
      detail: "Free, 30 minutes, no obligation.",
    },
    {
      title: "Brand & Growth Workshop.",
      detail: `One day with the people who run the business: positioning, audience, what you won't do, and brand voice. Your written strategy arrives within two weeks. ${WORKSHOP_PRICE_DISPLAY}.`,
      href: "/brand-strategy-workshop",
      jess: true,
    },
    {
      title: "Ongoing support.",
      detail:
        "Guide, for businesses with one marketer or a small team: monthly meetings, priority-setting and coaching. Partner, for larger or growing teams: more time, often with heads of sales and marketing. Ongoing support is priced monthly after the workshop, based on how much time your team needs. Three-month minimum.",
    },
  ];

/** The visible FAQ and the FAQPage markup both read from this list. */
const faqs: { q: string; a: string }[] = [
  {
    q: "How much does a brand strategy consultant cost?",
    a: `The Brand & Growth Workshop costs ${WORKSHOP_PRICE_DISPLAY}, depending on the size and complexity of the business. Ongoing support is priced monthly after the workshop, based on how much time your team needs.`,
  },
  {
    q: "How long does it take?",
    a: "The workshop is one day. Your written strategy arrives within two weeks.",
  },
  {
    q: "Do you work outside Wales?",
    a: "Yes. Jess is based in Abergavenny and works with businesses across the UK, in person or online.",
  },
  {
    q: "Do we have to use Alchemy for the creative work afterwards?",
    a: "No. The strategy is yours to use with any team or supplier. If you want help putting it into practice, Alchemy Branding Studio can deliver identity, websites, content, social and animation, but there's no obligation.",
  },
  {
    q: "What's the difference between a brand strategy consultant and a branding agency?",
    a: "A consultant decides what the brand should stand for and say. An agency designs and delivers it. Alchemy does both, so the strategy and the creative work stay joined up.",
  },
];

// Dragon Fire is a text colour on Dusk only. On Dawn, links are Dusk with a
// Dragon Fire underline (AGENTS.md, 27 Oct 2026).
const linkOnDusk =
  "text-dragon-fire underline underline-offset-4 hover:text-fire-60 transition-colors";
const linkOnDawn =
  "text-dusk underline decoration-dragon-fire decoration-2 underline-offset-4 hover:decoration-dusk transition-colors";

const two = (n: number) => String(n).padStart(2, "0");

export default async function BrandStrategyConsultantPage() {
  const aqualogic = await safeFetch<FeaturedCaseStudy[]>(
    caseStudiesBySlugsQuery,
    [],
    { params: { slugs: [AQUALOGIC_SLUG] } },
  );

  return (
    <>
      <PageJsonLd
        data={serviceSchema({
          name: "Brand strategy consultancy",
          serviceType: "Brand strategy consultant",
          path: PATH,
          description: DESCRIPTION,
        })}
      />
      <PageJsonLd data={faqPageSchema(faqs)} />

      {/*
        Hero. On Dawn, type-led, copy left, with Jess as a round byline
        portrait beside the location line. See the note at the top of the
        file for why this shape. No price here.

        jess-portrait.webp is a square cut (480px, left 250, top 60) from
        public/roundtable/roundtable-jess.webp, which is itself cut from the
        May 2026 shoot with the slide behind her blurred.
      */}
      <section className="relative isolate overflow-hidden bg-dawn text-dusk pt-[150px] pb-[100px] md:pt-[200px] md:pb-[130px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-full bg-[radial-gradient(50%_60%_at_88%_10%,rgba(254,109,76,0.10),transparent_70%)]"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
          <div className="max-w-4xl">
            <h1 className="font-display leading-[1.05] text-dusk text-[clamp(2.5rem,5.4vw,5rem)]">
              Brand strategy consultant for growing businesses
            </h1>
            <div className="mt-10 flex items-center gap-5 md:gap-6">
              <Image
                src="/consultant/jess-portrait.webp"
                alt="Jess Morgan, co-founder and strategy director at Alchemy Branding Studio."
                width={480}
                height={480}
                sizes="(min-width: 768px) 112px, 80px"
                priority
                className="h-20 w-20 md:h-28 md:w-28 shrink-0 rounded-full object-cover ring-4 ring-dragon-fire/70 ring-offset-4 ring-offset-dawn"
              />
              <p className="max-w-xl text-[1rem] md:text-[1.0625rem] leading-[1.6] text-dusk/80">
                <Link href="/about" className={linkOnDawn}>
                  Jess Morgan
                </Link>
                , based in Abergavenny, working with SMEs across Cardiff, South
                Wales and the UK.
              </p>
            </div>
            <p className="mt-10 max-w-3xl text-[1.125rem] leading-[1.7] text-dusk/80">
              A brand strategy consultant decides what your business stands
              for, who it&apos;s for and what your marketing should say, so
              your team and suppliers stop guessing. Jess works with founders
              and leadership teams of businesses turning over roughly £500k to
              £15M, then stays on to help put the plan into practice.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button variant="primary" href={bookingHref} external>
                Book a Clarity Call
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Sound familiar? */}
      <section
        aria-labelledby="familiar-heading"
        className="bg-dusk-80 py-[120px] border-y border-dusk-60"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <h2
            id="familiar-heading"
            className="font-display text-h2 max-w-3xl text-dawn"
          >
            Sound familiar?
          </h2>
          <StaggeredList
            as="ol"
            className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {familiar.map((item, i) => (
              <li
                key={item}
                className="rounded-card bg-dusk border border-dusk-60 p-7"
              >
                <span
                  aria-hidden="true"
                  className="text-dragon-fire font-bold text-[0.875rem]"
                >
                  {two(i + 1)}
                </span>
                <p className="mt-2 font-display text-[1.375rem] leading-[1.35] text-dawn">
                  {item}
                </p>
              </li>
            ))}
          </StaggeredList>
        </div>
      </section>

      {/* How it works. The only price on the page is in step 02. */}
      <section aria-labelledby="how-heading" className="bg-dusk py-[120px]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <h2
            id="how-heading"
            className="font-display text-h2 max-w-3xl text-dawn"
          >
            How it works
          </h2>
          <StaggeredList as="ol" className="mt-12 grid grid-cols-1 gap-6">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="rounded-card bg-dusk-80 border border-dusk-60 p-7 md:p-8"
              >
                <div
                  className={
                    step.jess
                      ? "grid grid-cols-1 gap-8 md:grid-cols-[1.4fr_1fr] md:items-center"
                      : undefined
                  }
                >
                  <div>
                    <span
                      aria-hidden="true"
                      className="text-dragon-fire font-bold text-[0.875rem]"
                    >
                      {two(i + 1)}
                    </span>
                    <h3 className="mt-2 font-display text-[1.375rem] text-dawn">
                      {step.href ? (
                        <Link
                          href={step.href}
                          className="underline decoration-dragon-fire decoration-2 underline-offset-4 hover:text-dragon-fire transition-colors"
                        >
                          {step.title}
                        </Link>
                      ) : (
                        step.title
                      )}
                    </h3>
                    <p className="mt-3 max-w-3xl text-[1rem] leading-[1.65] text-dawn/65">
                      {step.detail}
                    </p>
                  </div>
                  {/*
                    827A3600 from the May 2026 shoot, the same file the Cardiff
                    page uses: the slide's client small print is blurred into
                    the file, so only "Origins & History" reads.
                  */}
                  {step.jess ? (
                    <Image
                      src="/cardiff/jess-workshop-origins.webp"
                      alt="Jess Morgan leading a Brand & Growth Workshop, presenting a slide titled Origins & History."
                      width={1600}
                      height={1067}
                      sizes="(min-width: 768px) 34vw, 100vw"
                      className="aspect-[3/2] w-full rounded-card object-cover object-[30%_50%] saturate-[0.9]"
                    />
                  ) : null}
                </div>
              </li>
            ))}
          </StaggeredList>
        </div>
      </section>

      {/* What's covered, and what isn't */}
      <section
        aria-labelledby="covered-heading"
        className="bg-dawn text-dusk py-[140px]"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-20 items-start">
            <h2 id="covered-heading" className="font-display text-h2 text-dusk">
              What&apos;s covered, and what isn&apos;t
            </h2>
            <p className="text-[1.0625rem] leading-[1.75] text-dusk/80">
              Strategy, sales strategy, systems and processes, people, content
              plans and marketing tech. Not PPC, paid ads or specialist
              content: Jess brings in trusted partners for those. Alchemy
              Branding Studio delivers{" "}
              <Link href="/brand-identity" className={linkOnDawn}>
                identity
              </Link>
              ,{" "}
              <Link href="/website-design" className={linkOnDawn}>
                websites
              </Link>
              , content, social and{" "}
              <Link href="/animation" className={linkOnDawn}>
                animation
              </Link>{" "}
              when you need them.
            </p>
          </div>
        </div>
      </section>

      {/* Consultant, fractional CMO or agency? */}
      <section
        aria-labelledby="compare-heading"
        className="bg-dusk-80 py-[120px] border-y border-dusk-60"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-20 items-start">
            <h2 id="compare-heading" className="font-display text-h2 text-dawn">
              Consultant, fractional CMO or agency?
            </h2>
            <div className="space-y-6 text-[1.0625rem] leading-[1.75] text-dawn/70">
              <p>
                A fractional CMO runs your marketing. An agency delivers it. A
                brand strategy consultant decides what it should say first.
              </p>
              <p>
                <Link
                  href="/fractional-cmo-vs-brand-strategy-consultant"
                  className={linkOnDusk}
                >
                  Fractional CMO or brand strategy consultant: which first?
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Results: the AquaLogic case study, then the workshop page's reviews */}
      <section aria-labelledby="results-heading" className="bg-dusk py-[120px]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <h2
            id="results-heading"
            className="font-display text-h2 max-w-3xl text-dawn"
          >
            Results
          </h2>
          {aqualogic.length > 0 ? (
            <Reveal>
              <WorkGrid items={aqualogic} />
            </Reveal>
          ) : (
            <p className="mt-8">
              <Link href={`/project/${AQUALOGIC_SLUG}`} className={linkOnDusk}>
                AquaLogic: a brand strategy and a live brand portal
              </Link>
            </p>
          )}
        </div>
      </section>

      {/* Reviews band: Space Green, Dawn words, no Dusk text (AGENTS.md). */}
      <section aria-label="Client reviews" className="bg-space-green py-[120px]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <StaggeredList
            as="ul"
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {workshopReviews.map((r) => (
              <li
                key={r.name}
                className="rounded-card bg-dusk/20 border border-dawn/15 p-7 flex flex-col"
              >
                <figure className="flex flex-col h-full">
                  <blockquote className="text-[1.0625rem] leading-[1.7] text-dawn/85">
                    &ldquo;{r.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 pt-5 border-t border-dawn/15 text-[0.9375rem] font-bold text-dawn">
                    {r.name}
                  </figcaption>
                </figure>
              </li>
            ))}
          </StaggeredList>
          <p className="mt-10">
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-dawn underline decoration-dawn/50 underline-offset-4 hover:decoration-dawn transition-colors"
            >
              Read all our Google reviews
            </a>
          </p>
        </div>
      </section>

      {/* FAQ. Native <details>, same pattern as the workshop page. */}
      <section aria-labelledby="faq-heading" className="bg-dusk py-[120px]">
        <div className="max-w-4xl mx-auto px-6 md:px-10">
          <h2 id="faq-heading" className="font-display text-h2 text-dawn">
            FAQ
          </h2>
          <ul className="mt-12 border-t border-dusk-60">
            {faqs.map((f) => (
              <li key={f.q} className="border-b border-dusk-60">
                <details className="group">
                  <summary className="flex items-start justify-between gap-6 py-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:text-dragon-fire transition-colors duration-200">
                    <span className="font-display text-[1.25rem] leading-[1.35] text-dawn group-hover:text-dragon-fire transition-colors duration-200">
                      {f.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className="shrink-0 mt-1 text-dragon-fire text-[1.5rem] leading-none transition-transform duration-300 ease-out group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <div className="pb-7 -mt-1 max-w-3xl">
                    <p className="text-[1rem] leading-[1.7] text-dawn/70">
                      {f.a}
                    </p>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCTA
        heading="Book a Clarity Call."
        subtext="Free, 30 minutes, no obligation."
        primary={{ label: "Book a Clarity Call", href: bookingHref, external: true }}
        secondary={null}
      />
    </>
  );
}
