import type { FormEvent, ReactNode } from "react";
import { useId, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CircleAlert, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import {
  budgetRanges,
  enquirySchema,
  type EnquiryData,
  newsletterConsentText,
  projectTypes,
  startTimelines,
} from "@/lib/schemas";
import { submitEnquiry } from "@/lib/submissions.functions";
import { cn } from "@/lib/utils";

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  projectType: string;
  location: string;
  budget: string;
  startTimeline: string;
  description: string;
  privacyAcknowledged: boolean;
  newsletterOptIn: boolean;
};
type FieldName = keyof FormValues;
type FormErrors = Partial<Record<FieldName, string>>;

const fieldLabels: Record<FieldName, string> = {
  fullName: "Full name",
  email: "Email",
  phone: "Phone / WhatsApp",
  projectType: "Project type",
  location: "Project location",
  budget: "Estimated budget",
  startTimeline: "Expected start",
  description: "Project description",
  privacyAcknowledged: "Privacy acknowledgement",
  newsletterOptIn: "Newsletter",
};

/** The text the studio receives on WhatsApp */
function enquiryMessage(data: EnquiryData) {
  const lines: [string, string | undefined][] = [
    ["Name", data.fullName],
    ["Phone", data.phone],
    ["Email", data.email],
    ["Project type", data.projectType],
    ["Location", data.location],
    ["Budget", data.budget],
    ["Expected start", data.startTimeline],
    ["Enquiring about", data.serviceContext],
    ["Newsletter", data.newsletterOptIn ? "Yes, please add me" : undefined],
    ["Project details", data.description],
  ];
  return [
    "*New enquiry from the website*",
    ...lines.filter(([, value]) => value).map(([label, value]) => `*${label}:* ${value}`),
  ].join("\n");
}

const inputClass =
  "w-full rounded-md border border-input bg-card px-3 py-2.5 text-sm text-foreground outline-none transition-shadow placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring aria-[invalid=true]:border-destructive";

export function EnquiryForm({
  defaultProjectType,
  serviceContext,
  source,
}: {
  defaultProjectType?: string;
  serviceContext?: string;
  source: string;
}) {
  const baseId = useId();
  const submit = useServerFn(submitEnquiry);
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    email: "",
    phone: "",
    projectType:
      defaultProjectType && (projectTypes as readonly string[]).includes(defaultProjectType)
        ? defaultProjectType
        : "",
    location: "",
    budget: "",
    startTimeline: "",
    description: "",
    privacyAcknowledged: false,
    newsletterOptIn: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const started = useRef(false);
  const honeypot = useRef<HTMLInputElement>(null);
  const errorSummary = useRef<HTMLDivElement>(null);
  const update = (name: FieldName, value: string | boolean) => {
    if (!started.current) {
      started.current = true;
      trackEvent("contact_form_start", {
        source,
      });
    }
    setValues((current) => ({
      ...current,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((current) => ({
        ...current,
        [name]: undefined,
      }));
    }
  };
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = enquirySchema.safeParse({
      ...values,
      privacyAcknowledged: values.privacyAcknowledged || undefined,
      serviceContext,
      sourcePage: source,
      website: honeypot.current?.value ?? "",
    });
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors as Partial<
        Record<FieldName, string[]>
      >;
      const nextErrors: FormErrors = {};
      (Object.keys(fieldLabels) as FieldName[]).forEach((name) => {
        const message = fieldErrors[name]?.[0];
        if (message) nextErrors[name] = message;
      });
      setErrors(nextErrors);
      requestAnimationFrame(() => errorSummary.current?.focus());
      return;
    }
    setErrors({});
    const url = whatsappUrl(enquiryMessage(parsed.data));
    // Opened straight from the tap, otherwise phones block it as a pop-up
    const chat = window.open(url, "_blank");
    if (chat) chat.opener = null;
    setSentUrl(url);
    trackEvent("contact_form_submit", {
      source,
      project_type: parsed.data.projectType,
    });
    // Also emails a copy if email has been set up in Vercel (see README)
    submit({ data: parsed.data }).catch(() => undefined);
  }
  if (sentUrl)
    return (
      <div
        role="status"
        className="rounded-lg border border-border bg-card p-8 text-center shadow-card"
      >
        <MessageCircle className="mx-auto size-12 text-primary" aria-hidden />
        <h3 className="text-headline-sm mt-4">One last step: press Send in WhatsApp</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          Your details are filled in and ready. We receive them once you press Send in the WhatsApp
          chat.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <a href={sentUrl} target="_blank" rel="noopener noreferrer">
              Open WhatsApp
            </a>
          </Button>
          <Button variant="frame" onClick={() => setSentUrl(null)}>
            Edit my details
          </Button>
        </div>
      </div>
    );
  const errorKeys = (Object.keys(errors) as FieldName[]).filter((name) => errors[name]);
  const fieldId = (name: FieldName) => `${baseId}-${name}`;
  const describedBy = (name: FieldName, hasHint = false) =>
    [errors[name] ? `${fieldId(name)}-err` : null, hasHint ? `${fieldId(name)}-hint` : null]
      .filter(Boolean)
      .join(" ") || undefined;
  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {errorKeys.length > 0 && (
        <div
          ref={errorSummary}
          tabIndex={-1}
          role="alert"
          className="rounded-md border border-destructive/40 bg-card p-4 text-sm outline-none"
        >
          <p className="flex items-center gap-2 font-semibold text-destructive">
            <CircleAlert className="size-4" aria-hidden />
            {"Please fix "}
            {errorKeys.length === 1 ? "this field" : `these ${errorKeys.length} fields`}:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-6 text-foreground">
            {errorKeys.map((errorKey) => (
              <li key={errorKey}>
                <a href={`#${fieldId(errorKey)}`} className="underline underline-offset-2">
                  {fieldLabels[errorKey]}
                  {": "}
                  {errors[errorKey]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id={fieldId("fullName")}
          label="Full name"
          required
          error={errors.fullName}
          className="sm:col-span-2"
        >
          <input
            id={fieldId("fullName")}
            autoComplete="name"
            className={inputClass}
            value={values.fullName}
            onChange={(event) => update("fullName", event.target.value)}
            aria-invalid={!!errors.fullName}
            aria-describedby={describedBy("fullName")}
            required
          />
        </Field>
        <Field
          id={fieldId("email")}
          label="Email"
          hint="Email or phone — at least one is required."
          error={errors.email}
        >
          <input
            id={fieldId("email")}
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            className={inputClass}
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email", true)}
          />
        </Field>
        <Field id={fieldId("phone")} label="Phone / WhatsApp" error={errors.phone}>
          <input
            id={fieldId("phone")}
            type="tel"
            autoComplete="tel"
            placeholder="+91 XXXXX XXXXX"
            className={inputClass}
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone")}
          />
        </Field>
        <Field id={fieldId("projectType")} label="Project type" required error={errors.projectType}>
          <select
            id={fieldId("projectType")}
            className={inputClass}
            value={values.projectType}
            onChange={(event) => update("projectType", event.target.value)}
            aria-invalid={!!errors.projectType}
            aria-describedby={describedBy("projectType")}
            required
          >
            <option value="">Select a project type</option>
            {projectTypes.map((projectType) => (
              <option key={projectType}>{projectType}</option>
            ))}
          </select>
        </Field>
        <Field id={fieldId("location")} label="Project location" optional>
          <input
            id={fieldId("location")}
            placeholder="e.g. Nagole, Hyderabad"
            className={inputClass}
            value={values.location}
            onChange={(event) => update("location", event.target.value)}
          />
        </Field>
        <Field id={fieldId("budget")} label="Estimated budget" optional>
          <select
            id={fieldId("budget")}
            className={inputClass}
            value={values.budget}
            onChange={(event) => update("budget", event.target.value)}
          >
            <option value="">Select a range</option>
            {budgetRanges.map((budgetRange) => (
              <option key={budgetRange}>{budgetRange}</option>
            ))}
          </select>
        </Field>
        <Field id={fieldId("startTimeline")} label="Expected start" optional>
          <select
            id={fieldId("startTimeline")}
            className={inputClass}
            value={values.startTimeline}
            onChange={(event) => update("startTimeline", event.target.value)}
          >
            <option value="">Select a timeframe</option>
            {startTimelines.map((startTimeline) => (
              <option key={startTimeline}>{startTimeline}</option>
            ))}
          </select>
        </Field>
        <Field
          id={fieldId("description")}
          label="Tell us about your project"
          required
          error={errors.description}
          className="sm:col-span-2"
        >
          <textarea
            id={fieldId("description")}
            rows={5}
            placeholder="Property type and size, rooms involved, current condition, style preferences…"
            className={inputClass}
            value={values.description}
            onChange={(event) => update("description", event.target.value)}
            aria-invalid={!!errors.description}
            aria-describedby={describedBy("description")}
            required
          />
        </Field>
      </div>
      <div className="space-y-4 rounded-md bg-surface-low p-4">
        <div>
          <div className="flex items-start gap-3">
            <input
              id={fieldId("privacyAcknowledged")}
              type="checkbox"
              className="mt-1 size-4 shrink-0 accent-primary"
              checked={values.privacyAcknowledged}
              onChange={(event) => update("privacyAcknowledged", event.target.checked)}
              aria-invalid={!!errors.privacyAcknowledged}
              aria-describedby={describedBy("privacyAcknowledged")}
              required
            />
            <label htmlFor={fieldId("privacyAcknowledged")} className="text-sm text-foreground">
              I agree that{" "}
              <span className="font-semibold">{"Sekhar Design Studio & Om Sai Associates"}</span>
              {" may use these details to respond to my enquiry, as described in the"}{" "}
              <Link to="/privacy-policy" className="text-gold underline underline-offset-2">
                privacy policy
              </Link>
              {". "}
              <span className="text-destructive">*</span>
            </label>
          </div>
          {errors.privacyAcknowledged && (
            <p
              id={`${fieldId("privacyAcknowledged")}-err`}
              className="mt-1 pl-7 text-xs font-medium text-destructive"
            >
              {"⚠ "}
              {errors.privacyAcknowledged}
            </p>
          )}
        </div>
        <div className="flex items-start gap-3">
          <input
            id={fieldId("newsletterOptIn")}
            type="checkbox"
            className="mt-1 size-4 shrink-0 accent-primary"
            checked={values.newsletterOptIn}
            onChange={(event) => update("newsletterOptIn", event.target.checked)}
          />
          <label htmlFor={fieldId("newsletterOptIn")} className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Optional:</span> {newsletterConsentText}
          </label>
        </div>
      </div>
      <input
        ref={honeypot}
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
      />
      <div className="space-y-2">
        <Button type="submit" size="lg" className="w-full sm:w-auto">
          <MessageCircle aria-hidden />
          Send enquiry on WhatsApp
        </Button>
        <p className="text-xs text-muted-foreground">
          WhatsApp opens with your details filled in. Just press Send.
        </p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  optional,
  hint,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label htmlFor={id} className="block text-sm font-semibold text-foreground">
        {label}
        {required && <span className="text-destructive">{" *"}</span>}
        {optional && <span className="font-normal text-muted-foreground">{" (optional)"}</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-err`} className="text-xs font-medium text-destructive">
          {"⚠ "}
          {error}
        </p>
      )}
    </div>
  );
}
