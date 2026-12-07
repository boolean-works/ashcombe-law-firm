"use client"

import { createStore } from "./store"

export type EnquiryStatus = "new" | "checking" | "accepted" | "declined" | "referred"
export type Enquiry = {
  ref: string
  createdAt: string
  name: string
  email: string
  phone: string
  contactPref: "email" | "phone"
  practice: string
  urgency: "routine" | "soon" | "urgent"
  deadline?: string
  summary: string
  otherParties: { name: string; relationship: string }[]
  otherSolicitor?: string
  files: { name: string; size: number; type: string }[]
  status: EnquiryStatus
  assignee?: string
  notes?: string
  seed?: boolean
}
export type Consultation = { ref: string; createdAt: string; practice: string; date: string; time: string; method: "phone" | "video"; name: string; email: string; phone: string; summary: string }

/** Sample enquiries so the triage board is never empty. Names are fictional. */
export const seedEnquiries: Enquiry[] = [
  { ref: "ENQ-7Q2K4M", createdAt: "2026-12-04T09:12:00Z", name: "Hannah Corrigan", email: "hannah@example.com", phone: "07700 900214", contactPref: "phone", practice: "employment", urgency: "urgent", deadline: "2026-12-19", summary: "Dismissed after raising concerns about overtime pay. My employer says it was redundancy but they have advertised my role. Last day was 22 September.", otherParties: [{ name: "Castellane Logistics Ltd", relationship: "Former employer" }], files: [{ name: "dismissal-letter.pdf", size: 182_000, type: "application/pdf" }], status: "new", seed: true },
  { ref: "ENQ-3HD8PW", createdAt: "2026-12-03T16:40:00Z", name: "Marcus Achterberg", email: "marcus@example.com", phone: "07700 900588", contactPref: "email", practice: "property", urgency: "soon", summary: "Buying a two-bed leasehold flat, offer accepted at £540,000. The lease has 78 years left and the seller hasn't mentioned an extension.", otherParties: [{ name: "Ruth Pemberton", relationship: "Seller" }], otherSolicitor: "Not yet known", files: [], status: "checking", assignee: "S.O.", seed: true },
  { ref: "ENQ-9VN1RT", createdAt: "2026-12-02T11:05:00Z", name: "Aisha Kamara", email: "aisha@example.com", phone: "07700 900731", contactPref: "phone", practice: "family", urgency: "routine", summary: "Separated in the summer. We agree on the children but not on the house. Looking for advice on options and mediation.", otherParties: [{ name: "Daniel Okonjo", relationship: "Husband" }], files: [], status: "new", seed: true },
  { ref: "ENQ-5LC6YB", createdAt: "2026-12-01T14:22:00Z", name: "Gareth Llewellyn", email: "gareth@example.com", phone: "07700 900402", contactPref: "email", practice: "wills-probate", urgency: "routine", summary: "My mother died in October. I am the executor. The estate includes her house and some savings. No inheritance tax expected.", otherParties: [], files: [{ name: "will-copy.pdf", size: 96_000, type: "application/pdf" }], status: "accepted", assignee: "J.K.", seed: true },
  { ref: "ENQ-8RW3ZD", createdAt: "2026-11-30T10:31:00Z", name: "Sofia Marchetti", email: "sofia@example.com", phone: "07700 900917", contactPref: "email", practice: "immigration", urgency: "soon", deadline: "2027-01-30", summary: "Current Skilled Worker visa expires end of January. Employer is changing; need to know whether a new application is needed.", otherParties: [], files: [], status: "accepted", assignee: "A.N.", seed: true },
  { ref: "ENQ-2PF7KX", createdAt: "2026-11-28T15:48:00Z", name: "Oliver Haddon", email: "oliver@example.com", phone: "07700 900365", contactPref: "phone", practice: "employment", urgency: "soon", summary: "Small employer, 12 staff. We need to dismiss an employee for gross misconduct and want to get the process right.", otherParties: [{ name: "Harlow Fenwick", relationship: "Employee" }], files: [], status: "declined", notes: "Possible conflict with existing client Harlow Fenwick Ltd (AL-0412). Referred elsewhere.", seed: true },
]

export const localEnquiries = createStore<Enquiry[]>("al-enquiries-v1", [])
export const enquiryEdits = createStore<Record<string, Partial<Enquiry>>>("al-enquiry-edits-v1", {})
export const consultations = createStore<Consultation[]>("al-consultations-v1", [])

export const newRef = (prefix: string) => `${prefix}-${Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b % 32]).join("")}`
