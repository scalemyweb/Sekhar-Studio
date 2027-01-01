import { Link } from "@tanstack/react-router";
import logoMark from "@/assets/logo-mark-sm.png";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <Link
      to="/"
      className={cn("flex items-center gap-3 shrink-0", className)}
      aria-label={`${site.fullName} — home`}
    >
      <img src={logoMark} alt="" width={40} height={40} className="h-10 w-auto" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg font-semibold tracking-tight",
            inverted ? "text-ink-foreground" : "text-foreground",
          )}
        >
          {site.name}
        </span>
        <span
          className={cn(
            "text-label mt-1 text-[0.625rem]",
            inverted ? "text-ink-muted" : "text-muted-foreground",
          )}
        >
          {"& "}
          {site.partner}
        </span>
      </span>
    </Link>
  );
}
