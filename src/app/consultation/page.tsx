import type { Metadata } from "next"
import { Suspense } from "react"
import { ConsultationForm } from "@/components/forms/consultation-form"
import { PageHead } from "@/components/page-head"

export const metadata: Metadata = { title: "Book a free 15-minute call", description: "Speak to a lawyer for 15 minutes, free, by phone or video.", alternates: { canonical: "/consultation" } }

export default function ConsultationPage() {
  return (
    <>
      <PageHead kicker="Free first call" title="Book a free 15-minute call." intro="Speak to a qualified lawyer about your situation. We'll tell you honestly whether we can help and what it is likely to cost." />
      <div className="al-container"><Suspense fallback={<div className="h-96" />}><ConsultationForm /></Suspense></div>
    </>
  )
}
