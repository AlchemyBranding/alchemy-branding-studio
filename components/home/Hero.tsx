import Link from "next/link";

import Button from "@/components/Button";
import { ArrowDownIcon } from "@/components/icons";
import { bookingHref } from "@/lib/site";

export default function Hero() {
  return (
    <section
      aria-label="Hero"
      className="relative h-[100svh] min-h-[640px] overflow-hidden bg-dusk"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        role="presentation"
        className="absolute inset-0 h-full w-full object-cover"
        poster="/og-default.png"
      >
        {/* Homepage showreel. Poster + Dawn background fill the space
            until the video loads. */}
        <source
          src="/video/alchemy-branding-showreel-2026.mp4"
          type="video/mp4"
        />
      </video>

      {/* Legibility overlay: lighter at top, darker at the bottom where the
          hero copy sits, so it reads over the busy showreel underneath. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-dusk/20 via-dusk/40 to-dusk/85"
      />

      <div className="relative h-full max-w-7xl mx-auto px-6 md:px-10 flex flex-col justify-end pb-28 md:pb-32">
        <p
          className="text-eyebrow text-dragon-fire animate-fade-up"
          style={{ animationDelay: "200ms" }}
        >
          Brand strategy that fuels business growth
        </p>

        <h1
          className="font-display text-[clamp(3.5rem,7vw,8rem)] leading-[1.02] mt-4 animate-fade-up"
          style={{ animationDelay: "400ms" }}
        >
          <span className="block text-dawn">Look the part.</span>
          <span className="block italic text-dawn">Win the work.</span>
        </h1>

        {/* Location line for local and AI search. Wording fixed in
            alchemy-marketing-plan/15-ai-visibility.md section 3b. The link
            (10 Dec 2026) is the homepage's in-text link to the Cardiff page,
            which had no internal links. It goes on words already in the
            line, because the wording itself is fixed. */}
        <p
          className="mt-6 max-w-2xl text-[1rem] leading-[1.6] text-dawn/75 animate-fade-up"
          style={{ animationDelay: "475ms" }}
        >
          Brand strategy studio based in Abergavenny, working across{" "}
          <Link
            href="/branding-services-cardiff"
            className="text-dawn underline decoration-dragon-fire underline-offset-4 hover:text-dragon-fire transition-colors duration-200"
          >
            Cardiff and South Wales
          </Link>
          .
        </p>

        <p
          className="mt-6 max-w-2xl text-[1.125rem] leading-[1.6] text-dawn/85 animate-fade-up"
          style={{ animationDelay: "550ms" }}
        >
          We work out how your business should be positioned and who it&apos;s
          for, then build the brand and the plan to match, so everyone selling
          it is pulling towards the same goals.
        </p>

        <div
          className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up"
          style={{ animationDelay: "700ms" }}
        >
          <Button variant="primary" href={bookingHref} external>
            Book a Clarity Call
          </Button>
          <Button variant="secondary" href="/portfolio">
            See our work
          </Button>
        </div>
      </div>

      <a
        href="#featured-work"
        aria-label="Scroll to featured work"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-dawn/65 hover:text-dragon-fire transition-colors duration-200"
      >
        <span className="text-[0.75rem] uppercase tracking-[0.12em]">
          Scroll
        </span>
        <ArrowDownIcon className="w-4 h-4 animate-bounce-down" />
      </a>
    </section>
  );
}
