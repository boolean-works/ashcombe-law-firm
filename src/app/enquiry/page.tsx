import type { Metadata } from "next"
import { Suspense } from "react"
import { EnquiryForm } from "@/components/forms/enquiry-form"
import { PageHead } from "@/components/page-head"
import { firm } from "@/lib/site"

export const metadata: Metadata = { title: "Secure enquiry", description: "Send a confidential enquiry and documents. We reply within one working day.", alternates: { canonical: "/enquiry" } }

export default function EnquiryPage() {
  return (
    <>
      <PageHead kicker="Contact" title="Send a secure enquiry." intro="Tell us briefly what has happened. We run a conflict check first, then a lawyer replies within one working day.">
        <p className="mt-6 text-ink-2">Prefer to talk? Call <a href={firm.phoneHref} className="al-link al-num">{firm.phoneDisplay}</a>, {firm.hours}.</p>
      </PageHead>
      <div className="al-container"><Suspense fallback={<div className="h-96" />}><EnquiryForm /></Suspense></div>
    </>
  )
}
