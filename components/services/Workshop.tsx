import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import Button from "@/components/Button";
import { bookingHref } from "@/lib/site";

const outcomes: { title: string; body: ReactNode }[] = [
  {
    title: "Where the business is going",
    body: "Your growth goals for the next five to ten years, how you'll get there and how you win customers, so sales and marketing are set up to support it.",
  },
  {
    title: "Sharp positioning",
    body: "A short, memorable statement of who you serve, what you do, and why it matters, that your team can repeat under pressure.",
  },
  {
    title: "Audience clarity",
    body: "Defined ideal-customer segments, the words they use, and the buying journey you're actually operating in.",
  },
  {
    title: "A brand strategy doc",
    body: "Story, voice, messaging pillars, proof points: everything you need to brief copy, design, sales and hiring.",
  },
  {
    title: "A recommendation for what's next",
    // "Jess guides your team" links to /brand-strategy-consultant, the page
    // for that option (10 Dec 2026). Wording unchanged.
    body: (
      <>
        You take it from here,{" "}
        <Link
          href="/brand-strategy-consultant"
          className="text-dusk underline decoration-dragon-fire decoration-2 underline-offset-4 hover:decoration-dusk transition-colors"
        >
          Jess guides your team
        </Link>
        , or we deliver it. Sequenced and costed, so the next 6 to 12 months
        are clear.
      </>
    ),
  },
];

export default function Workshop() {
  return (
    <section
      aria-labelledby="workshop-heading"
      className="bg-dawn text-dusk py-[140px]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 lg:gap-20 items-start">
          <div className="lg:sticky lg:top-32">
            <p className="text-[0.8rem] font-medium uppercase tracking-[0.12em] text-space-green">
              Where we start
            </p>
            <h2
              id="workshop-heading"
              className="font-display text-h2 mt-4 text-dusk"
            >
              The Brand &amp; Growth Workshop.
            </h2>
            <p className="mt-6 text-[1.125rem] leading-[1.7] text-dusk/70 max-w-lg">
              Where the problem isn&apos;t obvious yet, we start with a
              structured workshop with your leadership team, before the
              logo or the website or the campaign. The goal is to name
              what&apos;s actually broken, and end with a strategy you can
              use, not a deck that gathers dust.
            </p>
            <p className="mt-6 text-[1.125rem] leading-[1.7] text-dusk/70 max-w-lg">
              One day with your team. Your brand strategy follows within two
              weeks.
            </p>
            <p className="mt-6 text-[1.125rem] leading-[1.7] text-dusk/70 max-w-lg">
              Most teams leave the workshop with a clearer view of their
              business than they came in with.
            </p>

            {/*
              Secondary action points at the workshop page rather than /contact.
              "brand strategy workshop" is the largest non-brand query on the
              site and this section is the strongest internal signal for it, so
              it needs to hand off to the page that answers the query. /contact
              is still one click away from the CTA at the foot of this page.
            */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button variant="primary" href={bookingHref} external>
                Book a Clarity Call
              </Button>
              <Button variant="secondary" href="/brand-strategy-workshop">
                How the workshop works
              </Button>
            </div>

            <div className="mt-10 relative aspect-[16/9] w-full max-w-lg overflow-hidden rounded-card border border-dusk/15">
              <Image
                src="/desk-chairs.jpg"
                alt="The Alchemy studio set up for a brand strategy workshop"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <ul className="space-y-6">
            {outcomes.map((o, i) => (
              <li
                key={o.title}
                className="rounded-card bg-dawn/60 border border-dusk/10 p-7"
              >
                <p className="text-space-green font-bold text-[0.9rem] tracking-wider">
                  Outcome 0{i + 1}
                </p>
                <h3 className="mt-2 font-bold text-[1.25rem] text-dusk">
                  {o.title}
                </h3>
                <p className="mt-3 text-[1rem] leading-[1.65] text-dusk/70">
                  {o.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
