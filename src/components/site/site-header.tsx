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
import headerPhone from "@/assets/header-phone.webp";
import headerWide from "@/assets/header-wide.webp";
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

      {/* The header photo. Phones get its middle part, larger, so that the words stay readable */}
      <Link to="/" aria-label={`${site.fullName} — home`} className="block bg-[#050608]">
        <picture>
          <source media="(min-width: 768px)" srcSet={headerWide} width={2048} height={360} />
          <img
            src={headerPhone}
            alt="We design your dream space, you live your dream life. Design, manage, build, deliver. Sekhar Studio, interior design and project management. Om Sai Associates, construction and turnkey solutions. 40+ years of experience and trust."
            width={1280}
            height={360}
            className="block h-auto w-full"
          />
        </picture>
      </Link>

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
