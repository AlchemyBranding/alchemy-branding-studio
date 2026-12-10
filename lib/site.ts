export const siteConfig = {
  name: "Alchemy Branding Studio",
  description: "Brand strategy, design and animation for ambitious businesses.",
  url: "https://alchemybranding.studio",
  email: "hello@alchemybranding.studio",
  // Public business number. Shown in the footer and used in the JSON-LD, so
  // the two always match (15-ai-visibility.md section 3b: same name, address
  // and phone on every listing).
  phone: "07734 794779",
  phoneE164: "+447734794779",
} as const;

export const whatsappHref = `https://wa.me/${
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "447734794779"
}`;

// Jess's Clarity Call booking page in Opus; utm_source tells Opus where the booking came from.
export const bookingHref =
  process.env.NEXT_PUBLIC_BOOKING_URL ??
  "https://opus.alchemybranding.studio/book/clarity-call?utm_source=website";

export const navLinks: ReadonlyArray<{
  label: string;
  href: string;
  external?: boolean;
}> = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Insights", href: "/news" },
  { label: "Podcast", href: "https://www.brandtoscale.co.uk", external: true },
  { label: "Contact", href: "/contact" },
];

export const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/alchemybrandingstudio", icon: "facebook" },
  { label: "Instagram", href: "https://www.instagram.com/alchemybrandingstudio", icon: "instagram" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/alchemy-branding-studio", icon: "linkedin" },
  { label: "Vimeo", href: "https://vimeo.com/alchemybrandingstudio", icon: "vimeo" },
  { label: "YouTube", href: "https://www.youtube.com/@alchemybrandingstudio", icon: "youtube" },
  { label: "TikTok", href: "https://www.tiktok.com/@jessalchemy", icon: "tiktok" },
] as const;

/**
 * Top-level static routes that take precedence over the /[slug]/ catch-all
 * (where blog posts live). Used by the blog post route's generateStaticParams
 * to filter out colliding slugs at build time.
 */
export const reservedSlugs = new Set<string>([
  "about",
  "portfolio",
  "services",
  "packages",
  "news",
  "contact",
  "project",
  "studio",
  "api",
  "free-brand-audit-for-smes",
  "custom-proposal-design",
  "animation",
  "brand-identity",
  "brand-strategy-workshop",
  "website-design",
  "branding-services-cardiff",
  "rebranding-agency",
  "brand-strategy-consultant",
  "motion",
  "portal",
  "projects",
  "privacy-policy",
  "cookie-policy",
  "environmental-policy",
  "sitemap.xml",
  "robots.txt",
  "favicon.ico",
]);

export const groupSites = [
  {
    name: "Alchemy Branding Studio",
    descriptor: "Strategy, brand and delivery",
    href: null,
  },
  {
    name: "Brand to Scale",
    descriptor: "The podcast",
    href: "https://www.brandtoscale.co.uk",
  },
  {
    name: "Jessica Morgan Consulting",
    descriptor: "Ongoing support for leadership teams",
    href: "https://www.jessicamorganconsulting.co.uk",
  },
] as const;
