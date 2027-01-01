import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/content/site";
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
