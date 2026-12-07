"use client";

import Image from "next/image";
import { useId, useState, type CSSProperties } from "react";

/**
 * Before and after comparison. Built 7 Dec 2026 for /rebranding-agency and
 * written to be dropped into case studies as it stands.
 *
 * - From `md` up it is one frame with a draggable divider: the "before" image
 *   sits on top of the "after" image and is clipped at the divider.
 * - Below `md` the two images sit side by side, each with its label. A
 *   draggable divider on a phone fights the page scroll, and half a logo is
 *   not much to look at 170px wide.
 *
 * One set of markup does both, so each image and its alt text exists once.
 *
 * The control is a native range input stretched over the frame. That gives
 * mouse drag, touch drag, click-to-jump, arrow keys, Home/End and Page
 * Up/Down, and a correct slider role for screen readers, without any pointer
 * maths of our own. It is not rendered as visible UI: the line and handle
 * under it are decoration that follow its value.
 *
 * Both images are lazy-loaded (next/image's default). Do not pass `priority`
 * unless the comparison is the first thing on the page.
 *
 * Not to be confused with components/motion/BeforeAfter.tsx, an older
 * hover-swap that nothing uses.
 */
type Side = {
  src: string;
  /** Describe what is in the picture. Required for both images. */
  alt: string;
  /** "cover" fills the frame and crops. "contain" shows the whole image,
   *  which is what a logo on a flat ground wants. Defaults to "cover". */
  fit?: "cover" | "contain";
  /** Tailwind object-position class, e.g. "object-[50%_30%]". */
  position?: string;
};

type Props = {
  before: Side;
  after: Side;
  /** What is being compared, used in the control's accessible name.
   *  E.g. "Athena Security Solutions". */
  subject: string;
  /** Frame ratio from `md` up. Tailwind class. */
  aspect?: string;
  /** Ratio of each image below `md`. Tailwind class, unprefixed. */
  mobileAspect?: string;
  /** Where the divider starts, 0 to 100. 50 shows half of each. */
  initial?: number;
  beforeLabel?: string;
  afterLabel?: string;
  /** next/image `sizes` for the desktop frame. */
  sizes?: string;
  className?: string;
};

const labelBase =
  "pointer-events-none absolute top-3 z-[3] rounded-full px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.12em] transition-opacity duration-200";

export default function BeforeAfter({
  before,
  after,
  subject,
  aspect = "md:aspect-[16/9]",
  mobileAspect = "aspect-[4/3]",
  initial = 50,
  beforeLabel = "Before",
  afterLabel = "After",
  sizes = "(min-width: 1024px) 60vw, (min-width: 768px) 90vw, 50vw",
  className = "",
}: Props) {
  const [pos, setPos] = useState(initial);
  const hintId = useId();

  const fitClass = (s: Side) =>
    `${s.fit === "contain" ? "object-contain" : "object-cover"} ${s.position ?? ""}`;

  return (
    <div
      className={`group/ba relative grid grid-cols-2 gap-2 md:block md:overflow-hidden md:rounded-card md:bg-dusk-80 ${aspect} ${className}`}
      style={{ "--ba-pos": `${pos}%` } as CSSProperties}
    >
      {/* After: the base layer on desktop, the right-hand image on mobile.
          Second in the frame visually, but first in the stacking order. */}
      <div
        className={`relative order-2 overflow-hidden rounded-card bg-dusk-80 ${mobileAspect} md:absolute md:inset-0 md:aspect-auto md:rounded-none`}
      >
        <Image
          src={after.src}
          alt={after.alt}
          fill
          sizes={sizes}
          className={fitClass(after)}
        />
        <span
          className={`${labelBase} left-3 bg-dragon-fire text-dusk md:left-auto md:right-3 ${
            pos > 88 ? "md:opacity-0" : ""
          }`}
        >
          {afterLabel}
        </span>
      </div>

      {/* Before: clipped at the divider on desktop. */}
      <div
        className={`relative order-1 overflow-hidden rounded-card bg-dawn ${mobileAspect} md:absolute md:inset-0 md:z-[1] md:aspect-auto md:rounded-none md:[clip-path:inset(0_calc(100%_-_var(--ba-pos))_0_0)]`}
      >
        <Image
          src={before.src}
          alt={before.alt}
          fill
          sizes={sizes}
          className={fitClass(before)}
        />
        <span
          className={`${labelBase} left-3 bg-dusk/90 text-dawn ${
            pos < 12 ? "md:opacity-0" : ""
          }`}
        >
          {beforeLabel}
        </span>
      </div>

      {/* Divider and handle. Decoration only: the range input is the control. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-[2] hidden w-0.5 -translate-x-1/2 bg-dawn md:block left-[var(--ba-pos)]"
      >
        <span className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-dawn text-dusk shadow-[0_2px_12px_rgba(0,0,0,0.35)] transition-transform duration-200 group-has-[input:focus-visible]/ba:scale-110 group-has-[input:focus-visible]/ba:outline-2 group-has-[input:focus-visible]/ba:outline-offset-2 group-has-[input:focus-visible]/ba:outline-dragon-fire group-hover/ba:scale-105">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 5 2.5 10 7 15M13 5l4.5 5-4.5 5" />
          </svg>
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`${subject}: before and after comparison`}
        aria-valuetext={`${pos}% before, ${100 - pos}% after`}
        aria-describedby={hintId}
        className="absolute inset-0 z-[4] m-0 hidden h-full w-full cursor-ew-resize appearance-none opacity-0 md:block"
      />
      <span id={hintId} className="sr-only">
        Drag, or use the left and right arrow keys, to move between the before
        and after images.
      </span>
    </div>
  );
}
