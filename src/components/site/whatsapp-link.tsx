import type { ReactNode } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { site, whatsappUrl } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export function WhatsAppLink({
  message,
  className,
  children,
  location,
}: {
  message?: string;
  className?: string;
  children: ReactNode;
  location: string;
}) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() =>
        trackEvent("whatsapp_click", {
          location,
        })
      }
    >
      {children}
    </a>
  );
}

export function FloatingWhatsApp() {
  return (
    <WhatsAppLink
      location="floating_button"
      className={cn(
        "fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#c99a4a] bg-[#050608] px-4 py-3 text-ink-foreground shadow-float",
        "transition-transform hover:scale-105",
      )}
    >
      <MessageCircle className="size-5 text-primary" aria-hidden />
      <span className="text-sm font-semibold">
        <span className="sr-only sm:not-sr-only">{"Chat on "}</span>WhatsApp
      </span>
    </WhatsAppLink>
  );
}

export function FloatingCall() {
  return (
    <a
      href={site.phone.href}
      aria-label={`Call ${site.phone.display}`}
      onClick={() => trackEvent("phone_click", { location: "floating_button" })}
      className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#fbc864] bg-gradient-to-b from-[#fbc864] to-[#eeae3c] px-4 py-3 text-sm font-semibold text-[#14100a] shadow-float transition-transform hover:scale-105"
    >
      <Phone className="size-5" aria-hidden />
      Call<span className="hidden sm:-ml-1 sm:inline">{site.phone.display}</span>
    </a>
  );
}
