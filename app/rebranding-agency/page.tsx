import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import BeforeAfter from "@/components/BeforeAfter";
import Button from "@/components/Button";
import FinalCTA from "@/components/home/FinalCTA";
import {
  PageJsonLd,
  faqPageSchema,
  serviceSchema,
} from "@/components/JsonLd";
import StaggeredList from "@/components/motion/StaggeredList";
import { indexableRobots } from "@/lib/seo";
import { bookingHref, siteConfig } from "@/lib/site";

/**
 * Commercial page for the "rebranding agency" query cluster. Copy is word for
 * word from alchemy-marketing-plan/work/website/2026-12-07-rebranding-agency-page.md
 * (approved by Dave, 7 Dec 2026). Change the copy there first, then here.
 *
 * Built from the same sections and components as /brand-strategy-workshop,
 * with one deliberate difference: the hero. AGENTS.md rules that service-page
 * heroes must not converge on one shape, so this one is the only centred,
 * type-only hero of the four. The pictures on this page are the before and
 * after pairs further down, and a photograph up here would compete with them.
 *
 * Price rule for this page: the only figure anywhere is the workshop range,
 * and it never appears in the title, meta description, H1 or hero.
 */
const PATH = "/rebranding-agency";
const TITLE = "Rebranding Agency for UK SMEs | Alchemy Branding Studio";
const DESCRIPTION =
  "Strategy-first rebrands for growing UK businesses. Real before and after examples, the four types of rebrand, and where to start. South Wales based.";
const CANONICAL = `${siteConfig.url}${PATH}`;
const OG_IMAGE = `${siteConfig.url}/opengraph-image`;

/**
 * Written out rather than run through getPageMetadata: the root layout's
 * title template appends "| Alchemy", and this title is specified in full, so
 * it has to be `absolute`.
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

const signs = [
  "You've grown, merged or changed hands, and the brand still describes the old business.",
  "Your best clients find you despite your brand, not because of it.",
  "Sales, marketing and the website all tell slightly different stories.",
  "You hesitate before sending people to your own website.",
];

const rebrandTypes: {
  type: string;
  changes: string;
  when: string;
  example: { name: string; href: string; rest?: string };
}[] = [
  {
    type: "Refresh",
    changes: "The look sharpens; the name and positioning stay",
    when: "The brand works, but looks dated",
    example: {
      name: "Welch Fitness",
      href: "/project/revitalising-welch-fitness-a-remarkable-rebranding-journey",
    },
  },
  {
    type: "Reposition",
    changes: "What you stand for and who you're for",
    when: "Ownership, strategy or market has changed",
    example: {
      name: "NuStaff",
      href: "/project/nustaff-post-mbo-rebrand-recruitment-agency",
      rest: ", after a management buyout",
    },
  },
  {
    type: "Rename",
    changes: "The name, and everything that follows from it",
    when: "The old name limits where you're going",
    example: {
      name: "Digeo Collective",
      href: "/project/digeo-collective-rebrand-brand-identity",
    },
  },
  {
    type: "Rebuild",
    changes: "Identity, website, premises and rollout together",
    when: "The whole business is stepping up",
    example: {
      name: "Christie Residential",
      href: "/project/handled-with-care-repositioning-christie-residential",
      rest: ", alongside an office move",
    },
  },
];

/**
 * The three before and after pairs. Athena was dropped at Dave's direction
 * on 7 Dec 2026.
 *
 * Every pair is logo against logo. New logos come from each client's brand
 * folder in Alchemy Clients (Healthy HR Primary on Growth Green, Christie
 * Primary Tagline on Hague Blue) or the case study hero (Welch Fitness,
 * enlarged 1.5x). Old logos: Welch Fitness from its OLD LOGOS folder,
 * Christie supplied by Dave. Healthy HR's old logo is a redraw (flower, Comfortaa,
 * pink from their old Instagram icon) made from a still of their old sign,
 * because no original file exists: an approximation, not the artwork. Old logos are shown with each client's OK.
 */
const examples: {
  name: string;
  kind: string;
  before: { src: string; alt: string; fit?: "cover" | "contain" };
  after: { src: string; alt: string; position?: string };
  aspect?: string;
  mobileAspect?: string;
  wasntWorking: string;
  changed: string;
  quote: string;
  attribution: string;
  href: string;
}[] = [
  {
    name: "Healthy HR",
    kind: "reposition",
    before: {
      src: "/rebranding/healthy-hr-old-logo.webp",
      alt: "The previous Healthy HR Consultancy logo: an outlined flower above the name in a rounded typeface, with the word consultancy beneath.",
    },
    after: {
      src: "/rebranding/healthy-hr-new-logo.webp",
      alt: "The new Healthy HR logo: the name in pale pink with a small flower mark, on dark green.",
    },
    wasntWorking:
      "A solid reputation, but an identity that lacked structure, messaging that played safe, and a website that couldn't support the next stage of growth.",
    changed:
      "A workshop-led rebrand built around three audience personas, with a new identity, a tone-of-voice framework and a persona-led website.",
    quote:
      "Jess and Dave took the time to deeply understand my vision and values, and helped me articulate thoughts and feelings I'd been struggling to put into words.",
    attribution: "Yasmin Neves, Founder, Healthy HR",
    href: "/project/healthy-hr-brand-workshop-branding-and-website",
  },
  {
    name: "Welch Fitness",
    kind: "refresh",
    before: {
      src: "/rebranding/welch-fitness-logo-before.webp",
      alt: "The previous Welch Fitness logo: a barbell above a green W.",
    },
    after: {
      src: "/rebranding/welch-fitness-logo-after.webp",
      alt: "The new Welch Fitness logo: a round badge with a W formed from two dumbbells, established 2019.",
    },
    wasntWorking:
      "The gym needed a brand that matched its focus on functional training and put off people looking for a trend-led gym.",
    changed:
      "A bolder, more restrained identity and a full brand system that does the recruiting before people walk in.",
    quote:
      "We went to them with an idea for our rebrand and they did all the rest.",
    attribution: "Natalie Davies, Welch Fitness",
    href: "/project/revitalising-welch-fitness-a-remarkable-rebranding-journey",
  },
  {
    name: "Christie Residential",
    kind: "rebuild",
    before: {
      src: "/rebranding/christie-logo-before.webp",
      alt: "The previous Christie Residential logo: CHRISTIE in white serif capitals above a rule and the word Residential, on slate blue.",
      fit: "cover",
    },
    after: {
      src: "/rebranding/christie-new-logo.webp",
      alt: "The new Christie Residential logo: a heart-shaped house mark beside the name, with the line Your home, handled with care.",
    },
    wasntWorking:
      "The brand didn't show that the agency sits apart from both corporate chains and personality-led agents.",
    changed:
      "A full rebrand around \"Your home, handled with care\", rolled out with the office move across signage, print, social and web.",
    quote:
      "It was obvious at the initial meeting that their approach was much more than simply smartening up our logo and livery.",
    attribution: "Brychan Todd, Branch Manager, Christie Residential",
    href: "/project/handled-with-care-repositioning-christie-residential",
  },
];

const refreshOrRebrand: { label: string; refresh: string; rebrand: string }[] = [
  { label: "Name", refresh: "Stays", rebrand: "May change" },
  { label: "Positioning", refresh: "Stays", rebrand: "Changes" },
  { label: "Logo", refresh: "Updated", rebrand: "New" },
  { label: "Website", refresh: "Updated", rebrand: "Usually new" },
  {
    label: "Best when",
    refresh: "The brand works but looks tired",
    rebrand: "The business has changed",
  },
];

const stages: {
  title: string;
  detail: string;
  href?: string;
  jess?: boolean;
  /** Adds the "Need ongoing support?" line linking /brand-strategy-consultant. */
  ongoing?: boolean;
}[] = [
  {
    title: "Clarity Call.",
    detail: "Free, 30 minutes. Is a rebrand the right move, and which type?",
  },
  {
    title: "Brand & Growth Workshop.",
    detail: `One day with the people who run the business: positioning, audience, what you won't do, and voice. Your written strategy arrives within two weeks. ${WORKSHOP_PRICE_DISPLAY}.`,
    href: "/brand-strategy-workshop",
    jess: true,
    ongoing: true,
  },
  {
    title: "Identity.",
    detail: "Concepts, development and a full set of brand guidelines.",
    href: "/brand-identity",
  },
  {
    title: "Website and materials.",
    detail: "A new site and the collateral the business actually uses.",
    href: "/website-design",
  },
  {
    title: "Launch and rollout.",
    detail:
      "Motion, animation and social content, so the new brand arrives properly.",
    href: "/animation",
  },
];

const launchChecklist = [
  "Brief the team, and give them the why, not just the new logo.",
  "Tell your best clients personally, before the public launch.",
  "Switch the website, email signatures and social profiles on the same day.",
  "Update directories, Google Business Profile and listings in the first week.",
  "Replace signage, vehicles and print as stock runs out, in a planned order.",
  "Tell the story publicly: what changed and why.",
];

/** The visible FAQ and the FAQPage markup both read from this list. */
const faqs: { q: string; a: string }[] = [
  {
    q: "How long does a rebrand take?",
    a: "The workshop is one day and the strategy follows within two weeks. Identity, website and rollout depend on the type of rebrand, and we agree the timeline before work starts.",
  },
  {
    q: "How much does a rebrand cost?",
    a: `The workshop costs ${WORKSHOP_PRICE_DISPLAY}. Everything after it is quoted once the strategy is agreed.`,
  },
  {
    q: "Can we keep our logo?",
    a: "Sometimes. If the strategy shows customers value it, a refresh may keep it and modernise it.",
  },
  {
    q: "Will we lose the recognition we've built?",
    a: "Not if strategy comes first. The workshop finds what customers already value, so the new brand keeps it.",
  },
  {
    q: "Do you rename businesses?",
    a: "Yes. Digeo Collective changed its name as part of its rebrand with us.",
  },
  {
    q: "When is the wrong time to rebrand?",
    a: "When the business itself hasn't decided where it's going. Fix the strategy first; a new logo can't do that job.",
  },
  {
    q: "How do we tell staff and customers?",
    a: "Staff first, then your best clients, then everyone else. The launch checklist above covers the order.",
  },
  {
    q: "Do we need a new website as well?",
    a: "Often, because the website is where most buyers meet the brand first. The strategy will tell you.",
  },
  {
    q: "Do you work with charities?",
    a: "Yes. Charities are one of the three groups we work with most.",
  },
  {
    q: "Do you work outside Wales?",
    a: "Yes. We're based in Abergavenny and work with businesses across the UK, in person or online.",
  },
];

// Dragon Fire is a text colour on Dusk only. On Dawn, links are Dusk with a
// Dragon Fire underline (AGENTS.md, 27 Oct 2026).
const linkOnDusk =
  "text-dragon-fire underline underline-offset-4 hover:text-fire-60 transition-colors";
const linkOnDawn =
  "text-dusk underline decoration-dragon-fire decoration-2 underline-offset-4 hover:decoration-dusk transition-colors";

const two = (n: number) => String(n).padStart(2, "0");

export default function RebrandingAgencyPage() {
  return (
    <>
      <PageJsonLd
        data={serviceSchema({
          name: "Rebranding",
          path: PATH,
          description: DESCRIPTION,
        })}
      />
      <PageJsonLd data={faqPageSchema(faqs)} />

      {/*
        Hero. Centred copy over a faded collage of logos Alchemy created,
        covering the whole section, which none of /brand-identity,
        /website-design or /brand-strategy-workshop is. The collage is baked
        as two transparent WebPs (desktop and mobile) from the white SVGs in
        each client's brand folder; a radial scrim keeps the copy clear. The
        logos are decoration here, so the images carry empty alt text. No
        price here.
      */}
      <section className="relative isolate overflow-hidden bg-dusk pt-[170px] pb-[110px] md:pt-[230px] md:pb-[160px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-[0.11]">
          <Image
            src="/rebranding/logos-mobile.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover md:hidden"
          />
          <Image
            src="/rebranding/logos-desktop.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="hidden object-cover md:block"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(60%_55%_at_50%_50%,rgba(25,25,25,0.92),rgba(25,25,25,0.55)_60%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-full bg-[radial-gradient(55%_60%_at_50%_0%,rgba(255,110,73,0.14),transparent_70%)]"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 text-center">
          <h1 className="font-display mx-auto max-w-5xl leading-[1.05] text-dawn text-[clamp(2.5rem,5.4vw,5rem)]">
            A rebranding agency for businesses that have outgrown their brand
          </h1>
          <p className="mx-auto mt-8 max-w-3xl text-[1.125rem] leading-[1.7] text-dawn/65">
            A rebrand changes how your business looks, sounds and is
            understood, so it matches the business you&apos;ve become. We start
            with strategy, so the new brand is built on decisions, not taste.
            Then we design the identity, the website and the rollout. Every
            rebrand starts with a one-day workshop, so you know what you need
            before you spend anything on design.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button variant="primary" href={bookingHref} external>
              Book a Clarity Call
            </Button>
            <Button variant="secondary" href="/contact">
              Send a brief
            </Button>
          </div>
        </div>
      </section>

      {/* Signs it's time to rebrand */}
      <section
        aria-labelledby="signs-heading"
        className="bg-dusk-80 py-[120px] border-y border-dusk-60"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <h2
            id="signs-heading"
            className="font-display text-h2 max-w-3xl text-dawn"
          >
            Signs it&apos;s time to rebrand
          </h2>
          <p className="mt-8 max-w-3xl text-[1.0625rem] leading-[1.75] text-dawn/70">
            It&apos;s time when the business has changed and the brand
            hasn&apos;t caught up. Growth, a merger, a buyout or a new market
            are the usual triggers.
          </p>
          <StaggeredList
            as="ol"
            className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {signs.map((sign, i) => (
              <li
                key={sign}
                className="rounded-card bg-dusk border border-dusk-60 p-7"
              >
                <span
                  aria-hidden="true"
                  className="text-dragon-fire font-bold text-[0.875rem]"
                >
                  {two(i + 1)}
                </span>
                <p className="mt-3 font-display text-[1.375rem] leading-[1.35] text-dawn">
                  {sign}
                </p>
              </li>
            ))}
          </StaggeredList>
          <p className="mt-10 text-[1.0625rem] leading-[1.75]">
            <Link
              href="/outgrown-your-brand-five-questions"
              className={linkOnDusk}
            >
              Outgrown your brand? Five questions
            </Link>
          </p>
        </div>
      </section>

      {/* The four types of rebrand */}
      <section
        aria-labelledby="types-heading"
        className="bg-dawn text-dusk py-[140px]"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <h2
            id="types-heading"
            className="font-display text-h2 max-w-3xl text-dusk"
          >
            The four types of rebrand
          </h2>
          <p className="mt-8 max-w-3xl text-[1.0625rem] leading-[1.75] text-dusk/80">
            Not every rebrand means starting again. Most fall into one of four
            types, and the workshop tells you which one you need.
          </p>
          {/* A real table. It scrolls sideways inside its own region on a
              narrow screen rather than being flattened into cards, which
              would throw away the row and column headers. */}
          <div
            role="region"
            aria-labelledby="types-heading"
            tabIndex={0}
            className="mt-12 overflow-x-auto rounded-card border border-dusk/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusk"
          >
            <table className="w-full min-w-[720px] border-collapse text-left text-[1rem] leading-[1.55]">
              <thead>
                <tr className="bg-dusk text-dawn">
                  {["Type", "What changes", "When it's right", "Example"].map(
                    (h) => (
                      <th
                        key={h}
                        scope="col"
                        className="px-6 py-4 text-[0.8rem] font-bold uppercase tracking-[0.1em]"
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {rebrandTypes.map((row) => (
                  <tr key={row.type} className="border-t border-dusk/15">
                    <th
                      scope="row"
                      className="px-6 py-5 align-top font-display text-[1.25rem] font-normal text-dusk"
                    >
                      {row.type}
                    </th>
                    <td className="px-6 py-5 align-top text-dusk/80">
                      {row.changes}
                    </td>
                    <td className="px-6 py-5 align-top text-dusk/80">
                      {row.when}
                    </td>
                    <td className="px-6 py-5 align-top text-dusk/80">
                      <Link href={row.example.href} className={linkOnDawn}>
                        {row.example.name}
                      </Link>
                      {row.example.rest}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Before and after */}
      <section
        aria-labelledby="before-after-heading"
        className="bg-dusk py-[120px]"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <h2
            id="before-after-heading"
            className="font-display text-h2 max-w-3xl text-dawn"
          >
            Before and after
          </h2>
          <p className="mt-8 max-w-3xl text-[1.0625rem] leading-[1.75] text-dawn/70">
            Here&apos;s what three rebrands looked like before and after, and
            what changed underneath.
          </p>

          <ol className="mt-16 space-y-20 lg:space-y-28">
            {examples.map((ex, i) => (
              <li
                key={ex.name}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16"
              >
                <div className={i % 2 === 1 ? "lg:order-2" : undefined}>
                  <BeforeAfter
                    subject={ex.name}
                    before={{ fit: "contain", ...ex.before }}
                    after={ex.after}
                    aspect={ex.aspect}
                    mobileAspect={ex.mobileAspect}
                    sizes="(min-width: 1024px) 55vw, (min-width: 768px) 92vw, 50vw"
                  />
                </div>
                <div>
                  <span
                    aria-hidden="true"
                    className="text-dragon-fire font-bold text-[0.875rem]"
                  >
                    {two(i + 1)}
                  </span>
                  <h3 className="mt-2 font-display text-[1.75rem] leading-[1.2] text-dawn">
                    {ex.name} ({ex.kind})
                  </h3>
                  <div className="mt-6 space-y-4 text-[1rem] leading-[1.7] text-dawn/70">
                    <p>
                      <strong className="font-bold text-dawn">
                        What wasn&apos;t working:
                      </strong>{" "}
                      {ex.wasntWorking}
                    </p>
                    <p>
                      <strong className="font-bold text-dawn">
                        What changed:
                      </strong>{" "}
                      {ex.changed}
                    </p>
                  </div>
                  <figure className="mt-7 border-l-2 border-dragon-fire pl-5">
                    <blockquote className="font-display text-[1.1875rem] leading-[1.5] text-dawn">
                      &ldquo;{ex.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-3 text-[0.9375rem] text-dawn/65">
                      {ex.attribution}
                    </figcaption>
                  </figure>
                  <p className="mt-7">
                    <Link href={ex.href} className={linkOnDusk}>
                      Read the {ex.name} case study
                    </Link>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Rebrand or refresh? */}
      <section
        aria-labelledby="refresh-heading"
        className="bg-dawn text-dusk py-[140px]"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-20 items-start">
            <div className="lg:sticky lg:top-32">
              <h2
                id="refresh-heading"
                className="font-display text-h2 text-dusk"
              >
                Rebrand or refresh?
              </h2>
              <p className="mt-8 text-[1.0625rem] leading-[1.75] text-dusk/80">
                A refresh keeps what customers recognise and sharpens it. A
                rebrand changes the name, the positioning or the whole look,
                because the business itself has changed.
              </p>
            </div>
            <div
              role="region"
              aria-labelledby="refresh-heading"
              tabIndex={0}
              className="overflow-x-auto rounded-card border border-dusk/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusk"
            >
              <table className="w-full min-w-[440px] border-collapse text-left text-[1rem] leading-[1.55]">
                <thead>
                  <tr className="bg-dusk text-dawn">
                    <td className="px-6 py-4" />
                    {["Refresh", "Rebrand"].map((h) => (
                      <th
                        key={h}
                        scope="col"
                        className="px-6 py-4 text-[0.8rem] font-bold uppercase tracking-[0.1em]"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {refreshOrRebrand.map((row) => (
                    <tr key={row.label} className="border-t border-dusk/15">
                      <th
                        scope="row"
                        className="px-6 py-5 align-top font-bold text-dusk"
                      >
                        {row.label}
                      </th>
                      <td className="px-6 py-5 align-top text-dusk/80">
                        {row.refresh}
                      </td>
                      <td className="px-6 py-5 align-top text-dusk/80">
                        {row.rebrand}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* How a rebrand works */}
      <section
        aria-labelledby="how-heading"
        className="bg-dusk-80 py-[120px] border-y border-dusk-60"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <h2
            id="how-heading"
            className="font-display text-h2 max-w-3xl text-dawn"
          >
            How a rebrand works
          </h2>
          <p className="mt-8 max-w-3xl text-[1.0625rem] leading-[1.75] text-dawn/70">
            Five stages, from a free call to a launched brand. The workshop
            comes first, because it decides everything after it.
          </p>
          <StaggeredList as="ol" className="mt-12 grid grid-cols-1 gap-6">
            {stages.map((stage, i) => (
              <li
                key={stage.title}
                className="rounded-card bg-dusk border border-dusk-60 p-7 md:p-8"
              >
                <div
                  className={
                    stage.jess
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
                      {stage.href ? (
                        <Link
                          href={stage.href}
                          className="underline decoration-dragon-fire decoration-2 underline-offset-4 hover:text-dragon-fire transition-colors"
                        >
                          {stage.title}
                        </Link>
                      ) : (
                        stage.title
                      )}
                    </h3>
                    <p className="mt-3 max-w-3xl text-[1rem] leading-[1.65] text-dawn/65">
                      {stage.detail}
                    </p>
                    {/* 10 Dec 2026: link in to /brand-strategy-consultant,
                        after the workshop step (brief part B4). Same line as
                        on /brand-strategy-workshop. */}
                    {stage.ongoing ? (
                      <p className="mt-3 max-w-3xl text-[1rem] leading-[1.65] text-dawn/65">
                        <strong className="font-bold text-dawn">
                          Need ongoing support?
                        </strong>{" "}
                        Jess can stay on after the workshop as your{" "}
                        <Link
                          href="/brand-strategy-consultant"
                          className={linkOnDusk}
                        >
                          brand strategy consultant
                        </Link>
                        .
                      </p>
                    ) : null}
                  </div>
                  {stage.jess ? (
                    <Image
                      src="/workshop/workshop-hero-jess.webp"
                      alt="Jess Morgan leading a brand workshop in the Alchemy studio."
                      width={2400}
                      height={3600}
                      sizes="(min-width: 768px) 34vw, 100vw"
                      className="aspect-[3/2] w-full rounded-card object-cover object-[50%_40%] saturate-[0.9]"
                    />
                  ) : null}
                </div>
              </li>
            ))}
          </StaggeredList>
        </div>
      </section>

      {/* What does a rebrand cost? The only price on the page. */}
      <section aria-labelledby="cost-heading" className="bg-dusk py-[120px]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-20 items-start">
            <h2 id="cost-heading" className="font-display text-h2 text-dawn">
              What does a rebrand cost?
            </h2>
            <p className="text-[1.0625rem] leading-[1.75] text-dawn/70">
              Every rebrand starts with the Brand &amp; Growth Workshop, at{" "}
              {WORKSHOP_PRICE_DISPLAY}. The workshop shows what the rebrand
              needs to cover, so the identity, website and rollout are quoted
              against a clear scope, not a guess.
            </p>
          </div>
        </div>
      </section>

      {/* Launching a rebrand: the checklist */}
      <section
        aria-labelledby="checklist-heading"
        className="bg-dawn text-dusk py-[140px]"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <h2
            id="checklist-heading"
            className="font-display text-h2 max-w-3xl text-dusk"
          >
            Launching a rebrand: the checklist
          </h2>
          <p className="mt-8 max-w-3xl text-[1.0625rem] leading-[1.75] text-dusk/80">
            A rebrand lands well when the people inside the business hear about
            it first.
          </p>
          <StaggeredList
            as="ol"
            className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8"
          >
            {launchChecklist.map((item, i) => (
              <li key={item} className="border-t border-dusk/20 pt-5">
                <span
                  aria-hidden="true"
                  className="text-space-green font-bold text-[0.875rem]"
                >
                  {two(i + 1)}
                </span>
                <p className="mt-2 font-display text-[1.25rem] leading-[1.4] text-dusk">
                  {item}
                </p>
              </li>
            ))}
          </StaggeredList>
        </div>
      </section>

      {/* Who we work with */}
      <section
        aria-labelledby="who-heading"
        className="bg-dusk-80 py-[120px] border-y border-dusk-60"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-20 items-start">
            <h2 id="who-heading" className="font-display text-h2 text-dawn">
              Who we work with
            </h2>
            <p className="text-[1.0625rem] leading-[1.75] text-dawn/70">
              Growing businesses, professional services firms and charities,
              roughly £500k to £15M turnover. Based in Abergavenny, working
              across Cardiff, South Wales and the UK.
            </p>
          </div>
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
        heading="Thinking about a rebrand?"
        subtext="Start with a Clarity Call."
        primary={{ label: "Book a Clarity Call", href: bookingHref, external: true }}
        secondary={null}
      />
    </>
  );
}
