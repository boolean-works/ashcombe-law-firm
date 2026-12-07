import { z } from "zod"

/** Shared between the forms (react-hook-form + zod) and the API routes. */
const phone = z.string().trim().regex(/^[+\d][\d\s()-]{5,}$/, "Enter a phone number we can reach you on")

export const practiceSlugs = ["family", "employment", "property", "wills-probate", "immigration"] as const

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your full name"),
  email: z.email("Enter a valid email address"),
  phone,
  contactPref: z.enum(["email", "phone"]),
  practice: z.enum(practiceSlugs, { error: "Choose the area your enquiry is about" }),
  urgency: z.enum(["routine", "soon", "urgent"]),
  deadline: z.union([z.iso.date(), z.literal("")]).optional(),
  summary: z.string().trim().min(20, "Tell us a little more (at least 20 characters)").max(2000, "Keep the summary under 2,000 characters"),
  otherParties: z.array(z.object({ name: z.string().trim().min(2, "Enter a name or remove this row").max(120), relationship: z.string().trim().max(80) })).max(5),
  otherSolicitor: z.string().trim().max(120).optional(),
  consentPrivacy: z.literal(true, { error: "Please confirm you have read the privacy notice" }),
  consentNoAdvice: z.literal(true, { error: "Please confirm you understand this is not yet advice" }),
  website: z.string().max(0).optional(),
})
export type EnquiryInput = z.infer<typeof enquirySchema>

export const consultationSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name"),
  email: z.email("Enter a valid email address"),
  phone,
  summary: z.string().trim().max(300, "Keep it under 300 characters").optional(),
  consent: z.literal(true, { error: "Please confirm you understand the call is not legal advice" }),
})
export type ConsultationInput = z.infer<typeof consultationSchema>

export const UPLOAD = {
  maxFiles: 3,
  maxTotal: 4 * 1024 * 1024, // Vercel functions accept ~4.5 MB request bodies
  types: { "application/pdf": "PDF", "image/jpeg": "JPG", "image/png": "PNG", "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "DOCX" } as Record<string, string>,
}
