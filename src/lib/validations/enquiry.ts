import { z } from "zod";
import { SERVICE_FORM_OPTIONS } from "@/config/site";

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(180, "Email must be 180 characters or fewer."),
  company: z
    .string()
    .trim()
    .max(120, "Company or brand must be 120 characters or fewer.")
    .optional()
    .or(z.literal("")),
  service: z.enum(SERVICE_FORM_OPTIONS, {
    message: "Please select a service.",
  }),
  budget: z
    .string()
    .trim()
    .max(80, "Budget must be 80 characters or fewer.")
    .optional()
    .or(z.literal("")),
  timeline: z
    .string()
    .trim()
    .max(80, "Timeline must be 80 characters or fewer.")
    .optional()
    .or(z.literal("")),
  description: z
    .string()
    .trim()
    .min(20, "Please share a brief project description (at least 20 characters).")
    .max(4000, "Description must be 4000 characters or fewer."),
  referenceUrl: z
    .string()
    .trim()
    .url("Please enter a valid URL (including https://).")
    .optional()
    .or(z.literal("")),
  consent: z.literal(true, {
    message: "Please agree to the Privacy Policy before submitting.",
  }),
  utmSource: z.string().trim().max(120).optional().or(z.literal("")),
  utmMedium: z.string().trim().max(120).optional().or(z.literal("")),
  utmCampaign: z.string().trim().max(120).optional().or(z.literal("")),
  // Honeypot field for spam prevention
  website: z.string().max(0).optional().or(z.literal("")),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
