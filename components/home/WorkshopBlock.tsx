import Image from "next/image";
import Link from "next/link";

import Button from "@/components/Button";
import Reveal from "@/components/motion/Reveal";

const capabilities: { title: string; body: string; href?: string }[] = [
  {
    title: "Branding and identity",
    body: "A look and voice that match the quality of your work.",
  },
  // Added 7 Dec 2026 with /rebranding-agency. The only linked item: the brief
  // for that page asked for a link from this list.
  {
    title: "Rebranding",
    body: "For businesses that have outgrown their brand.",
    href: "/rebranding-agency",
  },
  {
    title: "Websites",
    body: "Fast, clear sites that turn visitors into enquiries.",
  },
  {
    title: "Animation and motion",
    body: "Explaining the complicated in seconds.",
  },
  {
    title: "Content and social",
    body: "Keeping the brand alive after launch.",
  },
];

/**
 * Workshop-led foundation block. The brief says no service catalogue,
 * so capabilities sit BENEATH the main story rather than as the lead.
 *
 * The copy stops short of saying every project starts here, and says so
 * deliberately. Until 9 September 2026 the eyebrow and the h2 both claimed
 * it did, which was the strongest version of that claim anywhere on the
 * site and was not true: standalone work is taken, and /services says so
 * in its DirectRoute section (decisions/OPEN.md item 53). The workshop is
 * the recommended start, not a precondition. Keep it recommended and keep
 * it prominent. If this block ever reads as one option on a menu, it has
 * gone too far the other way.
 * Visual treatment: left-column copy + a stacked image collage on the
 * right (workshop in action), with subtle stagger reveal on scroll.
 *
 * Replace the three image src paths with real workshop photography
 * once available. Until then, the dawn-80 placeholder cards read as
 * a designed empty state, not a broken one.
 */
export default function WorkshopBlock() {
  return (
    <section
      id="workshop"
      aria-labelledby="workshop-heading"
      className="bg-dusk py-[140px] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-20 items-center">
          {/* Left column — copy + capabilities */}
          <div>
            <Reveal>
              <p className="text-[0.8rem] font-medium uppercase tracking-[0.12em] text-dragon-fire">
                Where the work starts
              </p>
              <h2
                id="workshop-heading"
                className="font-display text-h2 mt-4 text-dawn"
              >
                Growth stalls{" "}
                <span className="italic text-dawn">without foundations.</span>
              </h2>
              <div className="mt-8 space-y-5 text-[1.0625rem] leading-[1.75] text-dawn/75 max-w-xl">
                <p>
                  The thinking behind most brands lives in the heads of the
                  people who run the business. How it&apos;s positioned, who
                  it&apos;s for, what it turns down. It&apos;s never been
                  written down, so everyone selling and marketing the business
                  is working from a guess.
                </p>
                <p>
                  The{" "}
                  <strong className="font-bold text-dawn">
                    Brand &amp; Growth Workshop
                  </strong>{" "}
                  fixes that. One day with your team, then a full brand
                  strategy within two weeks, and a clear recommendation for
                  what comes next. Identity, website, animation and content all
                  build from it.
                </p>
                <p>
                  Already know what you need? You can commission it on its own.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={150}>
              <ul
                className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6"
                aria-label="Capabilities"
              >
                {capabilities.map((c) => (
                  <li key={c.title} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="mt-2 block w-5 h-px shrink-0 bg-dragon-fire"
                    />
                    <div>
                      <p className="text-[1rem] font-bold text-dawn">
                        {c.href ? (
                          <Link
                            href={c.href}
                            className="underline decoration-dragon-fire decoration-2 underline-offset-4 hover:text-dragon-fire transition-colors"
                          >
                            {c.title}
                          </Link>
                        ) : (
                          c.title
                        )}
                      </p>
                      <p className="mt-1 text-[0.875rem] leading-[1.55] text-dawn/65">
                        {c.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delayMs={300}>
              <div className="mt-10">
                <Button variant="primary" href="/brand-strategy-workshop">
                  Explore the workshop →
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Right column — image collage */}
          <Reveal delayMs={200}>
            <WorkshopCollage />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/**
 * Three-image collage. Top image is the hero shot; two smaller frames
 * stack below offset and at slight rotation for visual depth.
 *
 * Each image slot has a fallback styled empty state so the layout
 * still reads as designed before real photography lands.
 */
function WorkshopCollage() {
  const images: Array<{ src: string | null; alt: string }> = [
    {
      src: "/827A3212.jpg",
      alt: "Brand strategy workshop in progress at Alchemy",
    },
    {
      src: "/827A3629.jpg",
      alt: "Alchemy brand strategy session in the studio",
    },
    {
      src: "/dave-jess-desk.jpg",
      alt: "Jess and Dave working through a brand project at the studio",
    },
  ];
  const [main, secondary, tertiary] = images;

  return (
    <div className="relative aspect-square w-full max-w-[560px] mx-auto">
      {/* Main image, top right */}
      <Frame
        src={main.src}
        alt={main.alt}
        className="absolute top-0 right-0 w-[72%] aspect-[4/3] rotate-[1.5deg]"
      />
      {/* Portrait, lower left */}
      <Frame
        src={secondary.src}
        alt={secondary.alt}
        className="absolute bottom-0 left-0 w-[42%] aspect-[4/5] -rotate-[2deg] shadow-2xl"
      />
      {/* Larger front tile, lower centre, overlapping both */}
      <Frame
        src={tertiary.src}
        alt={tertiary.alt}
        className="absolute bottom-[12%] right-[2%] z-10 w-[58%] aspect-[3/2] rotate-[3deg] shadow-2xl"
      />

      {/* Soft dragon-fire glow behind the stack */}
      <div
        aria-hidden="true"
        className="absolute -inset-8 -z-10 bg-[radial-gradient(circle_at_center,rgba(255,110,73,0.18),transparent_60%)] blur-2xl"
      />
    </div>
  );
}

function Frame({
  src,
  alt,
  className,
}: {
  src: string | null;
  alt: string;
  className: string;
}) {
  return (
    <div
      className={`${className} rounded-card overflow-hidden bg-dusk-80 border border-dusk-60`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 280px, 50vw"
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-dusk-60 via-dusk-80 to-dusk">
          <span className="text-[0.625rem] uppercase tracking-[0.2em] text-dawn/65 text-center px-4">
            {alt}
          </span>
        </div>
      )}
    </div>
  );
}
