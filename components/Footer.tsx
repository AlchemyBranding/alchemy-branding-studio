import Image from "next/image";
import Link from "next/link";

import Button from "@/components/Button";
import CookieSettingsLink from "@/components/CookieSettingsLink";
import FooterNewsletter from "@/components/FooterNewsletter";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  TikTokIcon,
  VimeoIcon,
  YouTubeIcon,
} from "@/components/icons";
import Spotlight from "@/components/motion/Spotlight";
import {
  groupSites,
  bookingHref,
  navLinks,
  siteConfig,
  socialLinks,
  whatsappHref,
} from "@/lib/site";

const iconMap = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  linkedin: LinkedInIcon,
  vimeo: VimeoIcon,
  youtube: YouTubeIcon,
  tiktok: TikTokIcon,
} as const;

const labelStyle =
  "text-[0.75rem] font-bold uppercase tracking-[0.12em] text-dragon-fire";

// Footer "Navigate" list = the main nav, unchanged. /animation used to be
// injected here as a footer-only link because it was the one service page that
// existed. It now sits in the service list below with the other three, rather
// than appearing in both.
const footerNavLinks = navLinks;

/**
 * The service pages, plus the Cardiff page. Cardiff was added 10 Dec 2026
 * because nothing on the site linked to it (an orphan); the consultancy page
 * the same day. None of them is in the header, so before this the
 * only route to three of them was the /services hub or a link inside a case
 * study. Listing them here gives every page on the site a direct path to the
 * commercial pages.
 *
 * Kept in this file rather than lib/site.ts because the footer is the only
 * consumer. Promote it if a second one appears.
 */
const servicePageLinks = [
  { label: "Brand strategy workshop", href: "/brand-strategy-workshop" },
  { label: "Brand strategy consultant", href: "/brand-strategy-consultant" },
  { label: "Brand identity", href: "/brand-identity" },
  { label: "Rebranding", href: "/rebranding-agency" },
  { label: "Websites", href: "/website-design" },
  { label: "Animation & motion", href: "/animation" },
  { label: "Branding agency Cardiff", href: "/branding-services-cardiff" },
];

export default function Footer() {
  return (
    <footer className="bg-dusk border-t border-dusk-80 mt-auto">
      <Spotlight size={520} className="pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
        <FooterNewsletter />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: brand + socials */}
          <div>
            <Link href="/" className="inline-flex items-center" aria-label="Home">
              <Image
                src="/alchemy-logo-white.svg"
                alt="Alchemy Branding Studio"
                width={128}
                height={32}
                className="h-8 w-auto"
              />
            </Link>
            <p className="mt-5 text-[0.875rem] leading-relaxed text-dawn/65 max-w-xs">
              Brand strategy, design and animation for ambitious businesses.
            </p>
            <ul className="mt-6 flex items-center gap-4" aria-label="Social media">
              {socialLinks.map(({ label, href, icon }) => {
                const Icon = iconMap[icon];
                return (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="text-dawn/65 hover:text-dragon-fire transition-colors duration-200 inline-block"
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 2: navigate */}
          <div>
            <p className={labelStyle}>Navigate</p>
            <ul className="mt-5 space-y-2.5">
              {footerNavLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-[0.9rem] text-dawn/70 hover:text-dragon-fire transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className={`${labelStyle} mt-10`}>Services</p>
            <ul className="mt-5 space-y-2.5">
              {servicePageLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-[0.9rem] text-dawn/70 hover:text-dragon-fire transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: get in touch */}
          <div>
            <p className={labelStyle}>Get in touch</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-[0.9rem] text-dawn/70 hover:text-dragon-fire transition-colors duration-200 break-words"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phoneE164}`}
                  className="text-[0.9rem] text-dawn/70 hover:text-dragon-fire transition-colors duration-200"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.9rem] text-dawn/70 hover:text-dragon-fire transition-colors duration-200"
                >
                  WhatsApp
                </a>
              </li>
              <li className="pt-2">
                <Button href={bookingHref} variant="primary" size="small" external>
                  Book a Clarity Call
                </Button>
              </li>
            </ul>
          </div>

          {/* Column 4: group */}
          <div>
            <p className={labelStyle}>Part of the Alchemy Group</p>
            <ul className="mt-5 space-y-4">
              {groupSites.map(({ name, descriptor, href }) => (
                <li key={name}>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block"
                    >
                      <span className="block text-[0.9rem] font-bold text-dawn group-hover:text-dragon-fire transition-colors duration-200">
                        {name}
                      </span>
                      <span className="block text-[0.8rem] text-dawn/65">
                        {descriptor}
                      </span>
                    </a>
                  ) : (
                    <div>
                      <span className="block text-[0.9rem] font-bold text-dawn">
                        {name}
                      </span>
                      <span className="block text-[0.8rem] text-dawn/65">
                        {descriptor}
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 pt-10 border-t border-dusk-80 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[0.8rem] text-dawn/65">
          <p>© {new Date().getFullYear()} Alchemy Branding Studio. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 [&>*]:whitespace-nowrap">
            <Link href="/privacy-policy" className="hover:text-dragon-fire transition-colors duration-200">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="hidden sm:inline">|</span>
            <Link href="/cookie-policy" className="hover:text-dragon-fire transition-colors duration-200">
              Cookie Policy
            </Link>
            <span aria-hidden="true" className="hidden sm:inline">|</span>
            <Link href="/environmental-policy" className="hover:text-dragon-fire transition-colors duration-200">
              Environmental Policy
            </Link>
            <span aria-hidden="true" className="hidden sm:inline">|</span>
            <CookieSettingsLink />
          </div>
          <p>Design &amp; animation by Alchemy</p>
        </div>

        {/* Company details. The registered office is the only public postal
            address (15-ai-visibility.md section 3b). Never the old
            Hatherleigh Place address or a home address. Must match the
            address in components/JsonLd.tsx. */}
        <address className="mt-6 not-italic text-[0.8rem] leading-relaxed text-dawn/65">
          Alchemist Palace Ltd, trading as Alchemy Branding Studio. Registered
          office: International House, 10 Churchill Way, Cardiff CF10 2HE.
          Company number 13447052.
        </address>
      </div>
      </Spotlight>
    </footer>
  );
}
