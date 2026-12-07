import type { Metadata } from "next"
import Link from "next/link"
import { PageHead } from "@/components/page-head"
import { insights } from "@/lib/insights"
import { practiceBySlug } from "@/lib/practice"

export const metadata: Metadata = { title: "Insights", description: "Plain-English guides from the Ashcombe Law team.", alternates: { canonical: "/insights" } }
const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })

export default function InsightsPage() {
  const [first, ...rest] = insights
  return (
    <>
      <PageHead kicker="Insights" title="Plain-English guides." intro="General information to help you understand where you stand. Not legal advice: every situation is different." />
      <div className="al-container">
        <article className="grid gap-6 border-t border-ink py-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
          <p className="text-sm text-muted">{practiceBySlug(first.practice)?.name} · <time dateTime={first.date}>{dateFmt.format(new Date(first.date))}</time> · {first.minutes} min read</p>
          <div>
            <h2 className="text-[34px] leading-tight md:text-5xl"><Link href={`/insights/${first.slug}`} className="hover:text-oxblood">{first.title}</Link></h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">{first.description}</p>
          </div>
        </article>
        <div className="grid gap-x-10 border-t border-line md:grid-cols-3">
          {rest.map((a) => (
            <article key={a.slug} className="border-b border-line py-8 md:border-b-0">
              <p className="text-sm text-muted">{practiceBySlug(a.practice)?.name} · {a.minutes} min read</p>
              <h2 className="mt-3 text-2xl leading-snug"><Link href={`/insights/${a.slug}`} className="hover:text-oxblood">{a.title}</Link></h2>
              <p className="mt-3 leading-relaxed text-ink-2">{a.description}</p>
            </article>
          ))}
        </div>
      </div>
    </>
  )
}
