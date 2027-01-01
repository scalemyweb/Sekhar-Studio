import { createServerFn } from "@tanstack/react-start";

import { enquirySchema, newsletterSchema } from "./schemas";

/**
 * Both website forms are emailed to the studio through Resend (https://resend.com).
 * Set RESEND_API_KEY and FORMS_TO_EMAIL in Vercel. Until they are set, the forms
 * show their error message rather than pretending the details were received.
 */
async function emailStudio(subject: string, fields: Record<string, unknown>, replyTo?: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.FORMS_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Form not sent: RESEND_API_KEY and FORMS_TO_EMAIL are not set.");
    throw new Error("Form delivery is not configured.");
  }

  const text = Object.entries(fields)
    .filter(([, value]) => value !== undefined && value !== "")
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.FORMS_FROM_EMAIL || "Website <onboarding@resend.dev>",
      to: [to],
      reply_to: replyTo,
      subject,
      text,
    }),
  });
  if (!response.ok) {
    console.error("Form not sent: Resend answered", response.status, await response.text());
    throw new Error("Form delivery failed.");
  }
}

export const submitEnquiry = createServerFn({ method: "POST" })
  .validator(enquirySchema)
  .handler(async ({ data }) => {
    await emailStudio(
      `New enquiry: ${data.projectType} from ${data.fullName}`.replace(/[\r\n]+/g, " "),
      {
        Name: data.fullName,
        Email: data.email,
        "Phone / WhatsApp": data.phone,
        "Project type": data.projectType,
        Location: data.location,
        Budget: data.budget,
        "Expected start": data.startTimeline,
        Description: data.description,
        "Enquiring about": data.serviceContext,
        "Newsletter opt-in": data.newsletterOptIn ? "Yes" : "No",
      },
      data.email,
    );
    return { ok: true };
  });

export const subscribeNewsletter = createServerFn({ method: "POST" })
  .validator(newsletterSchema)
  .handler(async ({ data }) => {
    await emailStudio("New newsletter subscriber", {
      Email: data.email,
      Consent: "Given on the website",
      "Signed up from": data.sourcePage,
    });
    return { ok: true };
  });
