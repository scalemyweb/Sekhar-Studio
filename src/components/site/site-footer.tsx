import type { CSSProperties, ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import logoRound from "@/assets/logo-round.webp";
import { projectCategories } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import { NewsletterForm } from "./newsletter-form";
import { WhatsAppLink } from "./whatsapp-link";

// The header's gold, used for everything inside the footer
const headerGold = {
  "--primary": "#f5b94a",
  "--primary-hover": "#ffcf73",
  "--primary-foreground": "#14100a",
  "--ring": "#fbc35a",
} as CSSProperties;

const link = "inline-block py-1 transition-colors hover:text-[#fbc35a]";
const contactLink =
  "flex items-start gap-3 py-1 transition-colors hover:text-[#fbc35a] [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-[#fbc35a]";
const socialLink =
  "flex h-12 w-full items-center justify-center rounded-md border border-[#c99a4a] px-6 text-base font-medium text-white transition-colors hover:bg-[#f5b94a] hover:text-[#14100a]";

function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-4 font-header text-lg font-semibold text-[#fbc35a] after:mt-2 after:block after:h-0.5 after:w-10 after:-skew-x-[22deg] after:bg-[#f5b94a]">
      {children}
    </h2>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[#050608] font-header text-white" style={headerGold}>
      <div
        className="h-0.5 bg-[linear-gradient(90deg,#8a5a14,#f5b94a_27%,#8a5a14_50%,#f5b94a_73%,#8a5a14)]"
        aria-hidden
      />

      {/* One column on phones, two on tablets, four on desktop */}
      <div className="container-page grid grid-cols-1 gap-x-10 gap-y-12 py-14 text-base text-white/80 md:grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr_1.15fr] lg:gap-x-8 lg:text-sm xl:text-base">
        <div>
          <Link to="/" aria-label={`${site.fullName} — home`} className="inline-block rounded-full">
            <img
              src={logoRound}
              alt=""
              width={320}
              height={320}
              loading="lazy"
              className="size-36"
            />
          </Link>
          <p className="mt-5 text-lg font-semibold leading-snug text-white">
            Design Globally. <span className="text-[#fbc35a]">Build Locally.</span>
            <span className="block italic text-[#fbc35a]">Deliver Excellence.</span>
          </p>
        </div>

        <nav aria-label="Services">
          <Heading>Services</Heading>
          <ul>
            {services.map((service) => (
              <li key={service.slug}>
                <Link to="/services/$slug" params={{ slug: service.slug }} className={link}>
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Explore">
          <Heading>Explore</Heading>
          <ul>
            <li>
              <Link to="/about" className={link}>
                About us
              </Link>
            </li>
            <li>
              <Link to="/projects" className={link}>
                All projects
              </Link>
            </li>
            {projectCategories.map((category) => (
              <li key={category}>
                <Link to="/projects" search={{ category }} className={link}>
                  {category} projects
                </Link>
              </li>
            ))}
            <li>
              <Link to="/gallery" className={link}>
                Gallery
              </Link>
            </li>
            <li>
              <Link to="/contact" className={link}>
                Contact us
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <Heading>Contact us</Heading>
          <ul className="space-y-2">
            <li>
              <a
                href={site.phone.href}
                className={contactLink}
                onClick={() => trackEvent("phone_click", { location: "footer" })}
              >
                <Phone aria-hidden />
                {site.phone.display}
              </a>
            </li>
            <li>
              <WhatsAppLink location="footer" className={contactLink}>
                <MessageCircle aria-hidden />
                Chat on WhatsApp
              </WhatsAppLink>
            </li>
            <li>
              <a
                href={site.email.href}
                className={contactLink}
                onClick={() => trackEvent("email_click", { location: "footer" })}
              >
                <Mail aria-hidden />
                <span className="min-w-0 [overflow-wrap:anywhere]">{site.email.display}</span>
              </a>
            </li>
            <li className="flex items-start gap-3 py-1">
              <MapPin className="mt-0.5 size-4 shrink-0 text-[#fbc35a]" aria-hidden />
              {site.serviceAreas}
            </li>
            <li className="flex items-start gap-3 py-1">
              <Clock className="mt-0.5 size-4 shrink-0 text-[#fbc35a]" aria-hidden />
              <span>
                {site.hours.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-page grid gap-6 py-10 md:grid-cols-2 md:gap-10">
          <div>
            <Heading>Newsletter</Heading>
            <p className="max-w-md text-base text-white/80">
              Design inspiration, renovation tips and project stories — a few times a year.
            </p>
          </div>
          <NewsletterForm inverted source="footer" />
        </div>
      </div>

      {/* Social media: a button becomes a link once its address is filled in, in content/site.ts */}
      <div className="container-page pb-10">
        <div className="flex flex-col gap-4 border-t border-white/15 pt-8 md:flex-row md:items-center md:justify-between">
          <h2 className="font-header text-lg font-semibold text-[#fbc35a]">Follow us</h2>
          <ul className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            {site.social.map(({ label, href }) => (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={socialLink}
                    onClick={() => trackEvent("social_click", { network: label })}
                  >
                    {label}
                  </a>
                ) : (
                  <span className={socialLink}>{label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[#c99a4a]/50">
        {/* Extra space at the bottom keeps the floating call and WhatsApp buttons off the text */}
        <div className="container-page flex flex-col gap-2 pb-24 pt-6 text-sm text-white/70 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
          <p>
            © {new Date().getFullYear()} {site.fullName}. All rights reserved.
          </p>
          <Link to="/privacy-policy" className="hover:text-[#fbc35a]">
            Privacy policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
