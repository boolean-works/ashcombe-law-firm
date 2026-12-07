import type { Metadata } from "next"
import { Triage } from "@/components/admin/triage"

export const metadata: Metadata = { title: "Enquiry triage", alternates: { canonical: "/admin" } }

export default function AdminPage() {
  return (
    <div className="al-container pt-10 md:pt-16">
      <p className="al-kicker">Firm admin</p>
      <h1 className="mt-4 text-4xl md:text-5xl">Enquiry triage</h1>
      <p className="mt-4 max-w-2xl text-ink-2">Every enquiry is conflict-checked against the client and matter register before anyone reads it in full. Demo admin: changes save in this browser only; a live firm adds sign-in and a case-management system.</p>
      <div className="mt-10"><Triage /></div>
    </div>
  )
}
