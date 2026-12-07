import type { Metadata } from "next"
import { PageHead } from "@/components/page-head"

export const metadata: Metadata = { title: "Privacy notice", alternates: { canonical: "/privacy" } }

export default function Privacy() {
  return (
    <>
      <PageHead kicker="Privacy" title="Privacy notice" intro="A sample privacy notice for a demonstration firm. A live firm publishes its full notice here." />
      <div className="al-container prose prose-lg max-w-3xl prose-headings:font-serif prose-headings:font-medium">
        <h2>What we collect</h2>
        <p>The details you give us in an enquiry or booking: your name, contact details, a summary of your matter, the names of other people involved and any documents you choose to send.</p>
        <h2>Why we use it</h2>
        <p>To check for conflicts of interest, to reply to you, and if you instruct us, to act for you. We don&rsquo;t use enquiry details for marketing.</p>
        <h2>How long we keep it</h2>
        <p>Enquiries that don&rsquo;t become matters are deleted after 12 months. Client files are kept for the period required by law and professional rules.</p>
        <h2>On this demonstration site</h2>
        <p>Nothing is sent to a real firm. Enquiries and bookings are stored only in your own browser so that the admin screens can show them, and can be cleared from the admin page.</p>
      </div>
    </>
  )
}
