import { z } from "zod";

export const projectTypes = [
  "Residential interior design",
  "Home renovation",
  "Retail interior design",
  "Commercial interior design",
  "Space planning",
  "2D technical drawings",
  "3D visualization",
  "End-to-end project management",
  "Not sure yet",
] as const;

export const budgetRanges = [
  "Under ₹5 lakh",
  "₹5 – 10 lakh",
  "₹10 – 25 lakh",
  "₹25 – 50 lakh",
  "Above ₹50 lakh",
  "Prefer to discuss",
];

export const startTimelines = ["Within 1 month", "1 – 3 months", "3 – 6 months", "Just exploring"];

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((value) => value || undefined);

const phonePattern = /^[+]?[\d\s-]{10,16}$/;

export const enquirySchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Please enter your full name.")
      .max(120, "Name is too long."),
    email: z
      .string()
      .trim()
      .max(255)
      .optional()
      .transform((value) => value || undefined)
      .refine(
        (value) => !value || z.email().safeParse(value).success,
        "Please enter a valid email address.",
      ),
    phone: z
      .string()
      .trim()
      .max(30)
      .optional()
      .transform((value) => value || undefined)
      .refine(
        (value) => !value || phonePattern.test(value),
        "Please enter a valid 10-digit phone number.",
      ),
    projectType: z.enum(projectTypes, {
      error: "Please choose a project type.",
    }),
    location: optionalText(160),
    budget: optionalText(80),
    startTimeline: optionalText(80),
    description: z
      .string()
      .trim()
      .min(10, "Please describe your project in at least 10 characters.")
      .max(1500, "Please keep the description under 1500 characters."),
    privacyAcknowledged: z.literal(true, {
      error: "Please confirm you have read the privacy notice.",
    }),
    newsletterOptIn: z.boolean().default(false),
    serviceContext: optionalText(120),
    sourcePage: optionalText(200),
    website: z.string().max(0).optional(),
  })
  .refine((value) => !!(value.email || value.phone), {
    message: "Please provide an email address or phone number so we can reply.",
    path: ["email"],
  });

export type EnquiryData = z.infer<typeof enquirySchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  consent: z.literal(true, {
    error: "Please tick the box to confirm you'd like our emails.",
  }),
  sourcePage: optionalText(200),
  website: z.string().max(0).optional(),
});

export const newsletterConsentText =
  "I would like to receive interior design inspiration, renovation tips, project updates, and occasional offers by email. I can unsubscribe at any time.";
