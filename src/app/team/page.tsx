import type { Metadata } from "next"
import Link from "next/link"
import { Monogram } from "@/components/monogram"
import { PageHead } from "@/components/page-head"
import { practiceBySlug } from "@/lib/practice"
import { team } from "@/lib/team"

export const metadata: Metadata = { title: "Team", description: "The lawyers at Ashcombe Law.", alternates: { canonical: "/team" } }

export default function TeamPage() {
  return (
    <>
      <PageHead kicker="The team" title="The people who will handle your matter." intro="Every client has a named lawyer from the first call. Partners supervise every file." />
      <div className="al-container">
        <p className="mb-8 max-w-2xl text-sm text-muted">Shown by initials only: Ashcombe Law is a sample firm, so no real people are named or pictured.</p>
        <ul className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4" data-testid="team-grid">
          {team.map((p) => (
            <li key={p.initials} className="flex flex-col bg-parchment p-7">
              <Monogram initials={p.initials} size="lg" />
              <h2 className="mt-6 text-3xl">{p.initials}</h2>
              <p className="mt-1 text-[15px] font-semibold text-oxblood">{p.role}</p>
              <p className="mt-1 text-sm text-muted">{p.years} {p.years === 1 ? "year" : "years"} {p.role === "Trainee" ? "in training" : "qualified"}</p>
              <p className="mt-4 leading-relaxed text-ink-2">{p.focus}</p>
              <ul className="mt-auto flex flex-wrap gap-x-4 pt-5 text-sm">
                {p.practice.map((s) => <li key={s}><Link href={`/practice-areas/${s}`} className="al-link inline-flex min-h-11 items-center">{practiceBySlug(s)?.name}</Link></li>)}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
