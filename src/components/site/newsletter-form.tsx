import type { FormEvent } from "react";
import { useId, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CircleCheck, LoaderCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { newsletterConsentText, newsletterSchema } from "@/lib/schemas";
import { subscribeNewsletter } from "@/lib/submissions.functions";
import { cn } from "@/lib/utils";

export function NewsletterForm({
  inverted = false,
  source,
}: {
  inverted?: boolean;
  source: string;
}) {
  const id = useId();
  const subscribe = useServerFn(subscribeNewsletter);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; consent?: string; form?: string }>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");
  const started = useRef(false);
  const honeypot = useRef<HTMLInputElement>(null);
  const handleStart = () => {
    if (!started.current) {
      started.current = true;
      trackEvent("newsletter_start", {
        source,
      });
    }
  };
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const parsed = newsletterSchema.safeParse({
      email,
      consent,
      sourcePage: source,
      website: honeypot.current?.value ?? "",
    });
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      setErrors({
        email: fieldErrors.email?.[0],
        consent: fieldErrors.consent?.[0],
      });
      return;
    }
    setErrors({});
    setStatus("submitting");
    try {
      await subscribe({
        data: parsed.data,
      });
      setStatus("done");
      trackEvent("newsletter_success", {
        source,
      });
    } catch {
      setStatus("idle");
      setErrors({
        form: "We couldn't save your subscription. Please try again.",
      });
    }
  }
  const mutedText = inverted ? "text-ink-muted" : "text-muted-foreground";
  return status === "done" ? (
    <p
      role="status"
      className={cn(
        "flex items-start gap-2 text-sm",
        inverted ? "text-ink-foreground" : "text-foreground",
      )}
    >
      <CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
      Thank you — you're on the list. You can unsubscribe from any email we send.
    </p>
  ) : (
    <form onSubmit={handleSubmit} noValidate className="space-y-3" onFocus={handleStart}>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? `${id}-email-err` : undefined}
          className={cn(
            "h-11 w-full rounded-md border px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
            inverted
              ? "border-ink-foreground/25 bg-ink-foreground/5 text-ink-foreground placeholder:text-ink-muted"
              : "border-input bg-card",
          )}
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-60"
        >
          {status === "submitting" && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
          Subscribe
        </button>
      </div>
      {errors.email && (
        <p
          id={`${id}-email-err`}
          className={cn("text-xs font-medium", inverted ? "text-primary" : "text-destructive")}
        >
          {"⚠ "}
          {errors.email}
        </p>
      )}
      <div className="flex items-start gap-2">
        <input
          id={`${id}-consent`}
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          aria-invalid={!!errors.consent}
          className="mt-1 size-4 shrink-0 accent-primary"
        />
        <label htmlFor={`${id}-consent`} className={cn("text-xs leading-relaxed", mutedText)}>
          {newsletterConsentText}
        </label>
      </div>
      {errors.consent && (
        <p className={cn("text-xs font-medium", inverted ? "text-primary" : "text-destructive")}>
          {"⚠ "}
          {errors.consent}
        </p>
      )}
      {errors.form && (
        <p
          role="alert"
          className={cn("text-xs font-medium", inverted ? "text-primary" : "text-destructive")}
        >
          {"⚠ "}
          {errors.form}
        </p>
      )}
      <input
        ref={honeypot}
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
      />
    </form>
  );
}
