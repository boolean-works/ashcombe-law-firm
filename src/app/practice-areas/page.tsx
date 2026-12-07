import type { Metadata } from "next"
import Link from "next/link"
import { PageHead } from "@/components/page-head"
import { practices } from "@/lib/practice"

export const metadata: Metadata = { title: "Practice areas", description: "Family, employment, property, wills and probate, and immigration.", alternates: { canonical: "/practice-areas" } }

export default function PracticeAreas() {
  return (
    <>
      <PageHead kicker="Practice areas" title="Five areas, done properly." intro="We keep a deliberately narrow practice so every matter is handled by someone who does this work every day." />
      <div className="al-container grid gap-px bg-line md:grid-cols-2">
        {practices.map((p, i) => (
          <Link key={p.slug} href={`/practice-areas/${p.slug}`} className="group flex flex-col bg-parchment p-7 transition-colors hover:bg-paper md:p-10">
            <span className="al-num font-serif text-oxblood">{String(i + 1).padStart(2, "0")}</span>
            <h2 className="mt-4 text-3xl group-hover:text-oxblood md:text-4xl">{p.name}</h2>
            <p className="mt-3 max-w-md leading-relaxed text-ink-2">{p.short}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {p.services.slice(0, 4).map((s) => <li key={s} className="border border-line px-2.5 py-1 text-sm text-ink-2">{s}</li>)}
            </ul>
            <span className="mt-8 text-[15px] font-semibold text-green">Read more <span aria-hidden="true">→</span></span>
          </Link>
        ))}
      </div>
    </>
  )
}
