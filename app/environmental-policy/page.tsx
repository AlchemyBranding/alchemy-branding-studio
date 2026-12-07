import type { Metadata } from "next";

import LegalLayout from "@/components/legal/LegalLayout";

// The policy text is the signed version from the tenders work (December 2026).
// It is quoted in tender responses, so keep the wording exactly as signed and
// change it only when the policy itself is reviewed.
export const metadata: Metadata = {
  // Absolute, so the root layout's "%s | Alchemy" template does not shorten it.
  title: { absolute: "Environmental Policy | Alchemy Branding Studio" },
  description:
    "How Alchemy Branding Studio reduces the environmental impact of its work: remote-first working, low-carbon travel, low-impact production and responsible suppliers.",
  robots: { index: true, follow: true },
  // Without this the page inherits the root layout's canonical ("/") and
  // tells Google it is a duplicate of the homepage.
  alternates: { canonical: "/environmental-policy" },
};

export default function EnvironmentalPolicyPage() {
  return (
    <LegalLayout
      eyebrow="Policy"
      title="Environmental Policy"
      lastUpdated="December 2026"
    >
      <h2>Policy statement</h2>
      <p>
        Alchemy Branding Studio is committed to reducing the environmental
        impact of how we work and what we make. We are a small, home-based
        studio, so our biggest levers are travel, production methods, the
        suppliers we choose and the digital footprint of our work. This policy
        sets out what we do and how we keep improving.
      </p>
      <p>
        <strong>Scope:</strong> all work by Alchemist Palace Ltd, trading as
        Alchemy Branding Studio, including the freelancers and subcontractors
        who work on our projects.
      </p>

      <h2>Our commitments</h2>
      <ol>
        <li>
          <strong>Remote-first working.</strong> Our team and core freelancers
          work from home studios, so there is no daily commute and no separate
          office to heat and light.
        </li>
        <li>
          <strong>Meet online by default.</strong> We hold meetings, reviews
          and approvals online. We travel only when being in the room adds real
          value, such as workshops and recordings.
        </li>
        <li>
          <strong>Low-carbon travel.</strong> When we do travel, we use public
          transport where practical, share journeys, and combine visits to cut
          trips.
        </li>
        <li>
          <strong>Low-impact production.</strong> We favour animation and
          illustration over live-action shoots where it suits the brief. This
          avoids crew travel, vehicles, lighting rigs and location shoots.
        </li>
        <li>
          <strong>Digital first, not print.</strong> We deliver files and
          proofs digitally and only print when a client needs it. When print is
          needed, we recommend recycled or FSC-certified stock and responsible
          printers.
        </li>
        <li>
          <strong>Lighter digital files.</strong> We optimise images, video and
          websites for size, which cuts energy use and makes them faster and
          more accessible.
        </li>
        <li>
          <strong>Responsible suppliers.</strong> We prefer local and Welsh
          suppliers, and we ask suppliers about their own environmental
          practices when choosing who to work with.
        </li>
        <li>
          <strong>Reduce, reuse, recycle.</strong> We keep equipment in use for
          as long as possible, repair before replacing, and recycle electronics
          responsibly at end of life.
        </li>
        <li>
          <strong>Energy use.</strong> We switch off equipment when not in use
          and choose energy-efficient equipment when we replace it.
        </li>
        <li>
          <strong>Helping clients do the same.</strong> We advise clients on
          lower-impact options for their campaigns, such as digital-first
          activation and reusable assets that do not need remaking each year.
        </li>
      </ol>

      <h2>Responsibility and review</h2>
      <ol>
        <li>
          <strong>Responsibility:</strong> Dave Morgan, Co-founder and
          Operations Director, is responsible for this policy. Everyone who
          works on Alchemy projects is expected to follow it.
        </li>
        <li>
          <strong>Review:</strong> we review this policy every year, or sooner
          if our work changes, and update our commitments as we find better
          ways of working.
        </li>
        <li>
          <strong>Compliance:</strong> we comply with all relevant
          environmental legislation.
        </li>
      </ol>

      <p>
        Signed: Dave Morgan, Co-founder and Operations Director, Alchemist
        Palace Ltd (trading as Alchemy Branding Studio). Company number
        13447052.
      </p>
      <p>Date: December 2026. Next review: December 2027.</p>
    </LegalLayout>
  );
}
