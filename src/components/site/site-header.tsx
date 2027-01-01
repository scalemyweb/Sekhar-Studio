import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  CalendarDays,
  ChevronDown,
  CircleChevronDown,
  FileText,
  Handshake,
  House,
  Image,
  Layers,
  LayoutGrid,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
} from "lucide-react";
import logoRound from "@/assets/logo-round.webp";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { WhatsAppLink } from "./whatsapp-link";

const menu = [
  { to: "/", label: "Home", icon: House },
  { to: "/about", label: "About Us", icon: LayoutGrid },
  { to: "/services", label: "Services", icon: CircleChevronDown },
  { to: "/projects", label: "Projects", icon: Layers },
  { to: "/gallery", label: "Gallery", icon: Image },
  { to: "/blog", label: "Blog", icon: FileText },
  { to: "/clients", label: "Clients", icon: Handshake },
  { to: "/contact", label: "Contact Us", icon: Phone },
] as const;

const goldButton =
  "bg-gradient-to-b from-[#fbc864] to-[#eeae3c] text-[#14100a] shadow-none hover:from-[#ffd57f] hover:to-[#f5b94a]";

// The selected page gets the slanted gold tab
const menuLink =
  "relative isolate flex h-14 items-center gap-2 whitespace-nowrap px-3 text-[0.95rem] font-medium text-white transition-colors hover:text-[#fbc35a] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#fbc35a] data-[status=active]:text-[#14100a] xl:gap-2.5 xl:px-5 xl:text-base min-[1400px]:px-6 min-[1400px]:text-lg before:absolute before:inset-x-0 before:inset-y-0.5 before:-z-10 before:-skew-x-[22deg] before:bg-gradient-to-b before:from-[#fbc864] before:to-[#eeae3c] before:opacity-0 data-[status=active]:before:opacity-100";

function GoldLine() {
  return (
    <div
      className="h-0.5 bg-[linear-gradient(90deg,#8a5a14,#f5b94a_27%,#8a5a14_50%,#f5b94a_73%,#8a5a14)]"
      aria-hidden
    />
  );
}

function ContactLinks({ className }: { className?: string }) {
  return (
    <ul className={className}>
      <li>
        <a
          href={site.phone.href}
          onClick={() => trackEvent("phone_click", { location: "header" })}
          className="flex items-center gap-2 hover:text-[#fbc35a]"
        >
          <Phone className="size-4 fill-current text-[#fbc35a]" aria-hidden />
          {site.phone.display}
        </a>
      </li>
      <li>
        <a href={site.email.href} className="flex items-center gap-2 hover:text-[#fbc35a]">
          <Mail className="size-4 text-[#fbc35a]" aria-hidden />
          {site.email.display}
        </a>
      </li>
      <li className="flex items-center gap-2 lg:max-xl:hidden">
        <MapPin className="size-4 text-[#fbc35a]" aria-hidden />
        {site.address.display}
      </li>
    </ul>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuRow = useRef<HTMLElement>(null);
  const { pathname } = useLocation();

  // On phones, slide the menu row so that the current page's gold tab is in view
  useEffect(() => {
    const row = menuRow.current;
    const tab = row?.querySelector<HTMLElement>('[data-status="active"]');
    if (row) row.scrollLeft = tab ? tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2 : 0;
  }, [pathname]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-card focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      {/* Desktop: logo, slogan and contact details */}
      <div className="hidden bg-[#050608] font-header text-white lg:block">
        <div className="relative mx-auto flex max-w-[100rem] items-stretch justify-between overflow-hidden px-8 min-[1700px]:px-12">
          <Link
            to="/"
            aria-label={`${site.fullName} — home`}
            className="my-2.5 shrink-0 rounded-full"
          >
            <img src={logoRound} alt="" width={480} height={480} className="size-36 xl:size-40" />
          </Link>

          <span
            className="mx-3 w-1 shrink-0 -skew-x-[22deg] bg-gradient-to-b from-[#fbc864] to-[#c98a25]"
            aria-hidden
          />

          <p className="flex flex-col items-center justify-center whitespace-nowrap px-4 text-xl font-semibold leading-snug xl:text-2xl min-[1400px]:text-[1.75rem]">
            <span>
              Design Globally. <span className="text-[#fbc35a]">Build Locally.</span>
            </span>
            <span className="italic text-[#fbc35a]">Deliver Excellence.</span>
            <svg
              viewBox="0 0 370 36"
              className="mt-1 h-5 w-48 min-[1700px]:h-6 min-[1700px]:w-60"
              fill="none"
              aria-hidden
            >
              <path
                d="M2 9C70 2 150 1 203 7c-20 6-36 13-46 24 60-12 130-14 210-4"
                stroke="#e0a03a"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </p>

          <div className="flex flex-col items-end justify-center gap-4">
            <ContactLinks className="flex items-center whitespace-nowrap text-[0.8rem] font-medium min-[1700px]:text-sm [&>li+li]:ml-3 [&>li+li]:border-l [&>li+li]:border-[#c99a4a] [&>li+li]:pl-3" />
            <Button asChild className={`${goldButton} h-12 rounded-lg px-6 text-lg`}>
              <Link to="/contact">
                <CalendarDays className="!size-5" aria-hidden />
                Get a Free Consultation
              </Link>
            </Button>
          </div>
        </div>
        <GoldLine />
      </div>

      {/* Phones and tablets: the same banner, arranged to fit */}
      <div className="bg-[#050608] font-header text-white lg:hidden">
        <div className="mx-auto flex max-w-2xl items-stretch overflow-hidden pl-3 pr-3 sm:pl-6">
          <Link
            to="/"
            aria-label={`${site.fullName} — home`}
            className="my-2.5 shrink-0 self-center rounded-full"
          >
            <img
              src={logoRound}
              alt=""
              width={480}
              height={480}
              className="size-[6.5rem] min-[350px]:size-32 sm:size-40"
            />
          </Link>
          <span
            className="ml-5 w-[3px] shrink-0 -skew-x-[12deg] bg-gradient-to-b from-[#fbc864] to-[#c98a25] sm:ml-9"
            aria-hidden
          />
          <div className="flex min-w-0 flex-1 flex-col items-center justify-center gap-2.5 py-3 pl-4">
            <p className="whitespace-nowrap text-center text-[1.05rem] font-semibold leading-snug min-[380px]:text-lg sm:text-2xl">
              <span className="block">Design Globally.</span>
              <span className="block text-[#fbc35a]">Build Locally.</span>
              <span className="block italic text-[#fbc35a]">Deliver Excellence.</span>
            </p>
            <Button
              asChild
              className={`${goldButton} h-9 gap-1.5 px-2 text-xs min-[350px]:px-2.5 min-[350px]:text-[0.8rem] sm:h-11 sm:px-5 sm:text-base`}
            >
              <Link to="/contact">
                <CalendarDays aria-hidden />
                Get a Free Consultation
              </Link>
            </Button>
          </div>
        </div>
        <ContactLinks className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-t border-white/15 px-3 py-2.5 text-[0.8rem] font-medium sm:text-sm max-sm:[&>li:nth-child(2)]:order-last" />
        <GoldLine />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/15 bg-[#050608] font-header text-white">
        {/* Desktop menu: stays at the top while scrolling */}
        <nav
          aria-label="Primary"
          className="mx-auto hidden max-w-[100rem] items-center justify-between px-6 lg:flex xl:px-4 min-[1700px]:px-8"
        >
          {menu.map(({ to, label, icon: Icon }) => {
            const link = (
              <Link key={to} to={to} className={menuLink} activeOptions={{ exact: to === "/" }}>
                <Icon className="size-5 xl:size-6" strokeWidth={1.75} aria-hidden />
                {label}
                {to === "/services" && <ChevronDown className="size-4" aria-hidden />}
              </Link>
            );
            if (to !== "/services") return link;
            return (
              <div key={to} className="group relative">
                {link}
                <div className="invisible absolute left-0 top-full w-72 opacity-0 transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="rounded-b-lg border border-t-0 border-white/15 bg-[#0b0d11] py-2 shadow-float">
                    {services.map((service) => (
                      <li key={service.slug}>
                        <Link
                          to="/services/$slug"
                          params={{ slug: service.slug }}
                          className="block px-5 py-2 text-[0.95rem] text-white/85 hover:bg-white/10 hover:text-[#fbc35a]"
                        >
                          {service.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </nav>

        {/* Phones and tablets: the same menu row, which slides sideways, with the full menu button */}
        <div className="flex h-12 items-center lg:hidden">
          <nav
            ref={menuRow}
            aria-label="Pages"
            className="relative flex h-full min-w-0 flex-1 overflow-x-auto pl-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {menu.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={cn(menuLink, "h-full shrink-0 px-4")}
                activeOptions={{ exact: to === "/" }}
              >
                <Icon className="size-[1.1rem]" strokeWidth={1.75} aria-hidden />
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex h-full shrink-0 items-center border-l border-[#c99a4a]/60 px-1.5">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/10 hover:text-white"
                  aria-label="Open menu"
                >
                  <Menu className="!size-6" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[88vw] max-w-sm overflow-y-auto border-white/15 bg-[#050608] font-header text-white"
              >
                <SheetHeader>
                  <SheetTitle className="text-left text-white">Menu</SheetTitle>
                </SheetHeader>
                <nav
                  aria-label="Mobile"
                  className="mt-4 flex flex-col pb-8"
                  onClick={() => setOpen(false)}
                >
                  {menu.map(({ to, label, icon: Icon }) => (
                    <div key={to}>
                      <Link
                        to={to}
                        activeOptions={{ exact: to === "/" }}
                        className="flex items-center gap-3 rounded-md px-3 py-3 text-lg font-medium hover:bg-white/10 data-[status=active]:bg-[#f5b94a] data-[status=active]:text-[#14100a]"
                      >
                        <Icon className="size-5" strokeWidth={1.75} aria-hidden />
                        {label}
                      </Link>
                      {to === "/services" && (
                        <ul className="mb-2 ml-5 border-l border-[#c99a4a]/60 pl-4">
                          {services.map((service) => (
                            <li key={service.slug}>
                              <Link
                                to="/services/$slug"
                                params={{ slug: service.slug }}
                                className="block py-2 text-[0.95rem] text-white/80 hover:text-[#fbc35a]"
                              >
                                {service.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                  <Button asChild size="lg" className={`${goldButton} mt-5 text-base`}>
                    <Link to="/contact">
                      <CalendarDays aria-hidden />
                      Get a Free Consultation
                    </Link>
                  </Button>
                  <WhatsAppLink
                    location="mobile_menu"
                    className="mt-3 inline-flex h-12 items-center justify-center gap-2 rounded-md border border-[#c99a4a] text-base font-semibold"
                  >
                    <MessageCircle className="size-4 text-[#fbc35a]" aria-hidden />
                    Chat on WhatsApp
                  </WhatsAppLink>
                  <ContactLinks className="mt-6 space-y-3 px-3 text-[0.95rem]" />
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
