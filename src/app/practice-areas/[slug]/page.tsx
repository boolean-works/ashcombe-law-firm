import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Faqs } from "@/components/faqs"
import { Monogram } from "@/components/monogram"
import { insights } from "@/lib/insights"
import { practiceBySlug, practices } from "@/lib/practice"
import { byInitials } from "@/lib/team"

export function generateStaticParams() {
  return practices.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<"/practice-areas/[slug]">): Promise<Metadata> {
  const p = practiceBySlug((await params).slug)
  return p ? { title: `${p.name} law`, description: p.short, alternates: { canonical: `/practice-areas/${p.slug}` } } : {}
}

export default async function PracticePage({ params }: PageProps<"/practice-areas/[slug]">) {
  const p = practiceBySlug((await params).slug)
  if (!p) notFound()
  const lead = byInitials(p.lead)!
  const related = insights.filter((i) => i.practice === p.slug)
  return (
    <>
      <header className="al-container pt-10 pb-12 md:pt-20 md:pb-16">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href="/practice-areas" className="al-link inline-flex min-h-11 items-center">Practice areas</Link> <span aria-hidden="true">/</span> <span aria-current="page">{p.name}</span>
        </nav>
        <div className="mt-4 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <h1 className="text-[44px] leading-[1.05] md:text-[72px]">{p.name}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2 md:text-xl">{p.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/consultation?area=${p.slug}`} className="al-btn al-btn-primary">Book a free call</Link>
              <Link href={`/enquiry?area=${p.slug}`} className="al-btn al-btn-line">Send an enquiry</Link>
            </div>
          </div>
          <aside className="self-end border-t border-ink pt-6" aria-label="Who leads this team">
            <div className="flex items-center gap-4">
              <Monogram initials={lead.initials} />
              <div>
                <p className="font-serif text-xl">{lead.initials}</p>
                <p className="text-sm text-muted">{lead.role} · {lead.years} years qualified</p>
              </div>
            </div>
            <p className="mt-4 text-ink-2">{lead.focus}</p>
            <p className="mt-4 text-sm text-muted">{p.forWho}</p>
          </aside>
        </div>
      </header>

      <section aria-labelledby="svc-h" className="border-t border-line bg-paper">
        <div className="al-container grid gap-8 py-14 md:grid-cols-[1fr_2fr] md:py-20">
          <h2 id="svc-h" className="text-3xl md:text-4xl">What we handle</h2>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {p.services.map((s) => <li key={s} className="flex min-h-14 items-center border-b border-line text-lg">{s}</li>)}
          </ul>
        </div>
      </section>

      <section aria-labelledby="exp-h" className="al-container py-14 md:py-20">
        <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="al-kicker">What to expect</p>
            <h2 id="exp-h" className="mt-4 text-3xl md:text-4xl">From first call to outcome</h2>
          </div>
          <ol className="relative" data-testid="expect-steps">
            {p.expect.map((s, i) => (
              <li key={s.title} className="relative grid grid-cols-[48px_1fr] gap-4 pb-9 last:pb-0">
                {i < p.expect.length - 1 && <span className="absolute left-[15px] top-9 bottom-0 w-px bg-line-2" aria-hidden="true" />}
                <span className="al-num flex size-8 items-center justify-center rounded-full border border-green bg-parchment font-serif text-sm text-green">{i + 1}</span>
                <div>
                  <h3 className="text-2xl">{s.title}</h3>
                  <p className="mt-2 max-w-prose leading-relaxed text-ink-2">{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="time-h" className="border-t border-line">
        <div className="al-container grid gap-10 py-14 md:grid-cols-[1fr_2fr] md:py-20">
          <div>
            <p className="al-kicker">Typical timelines</p>
            <h2 id="time-h" className="mt-4 text-3xl md:text-4xl">How long it usually takes</h2>
            <p className="mt-4 text-sm text-muted">Every matter is different. We give you a timescale for yours in writing.</p>
          </div>
          <div>
            <table className="w-full text-left" data-testid="timelines">
              <thead>
                <tr className="border-b border-ink text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  <th scope="col" className="py-3 pr-4 font-semibold">Matter</th>
                  <th scope="col" className="py-3 font-semibold">Typical time</th>
                </tr>
              </thead>
              <tbody>
                {p.timelines.map((t) => (
                  <tr key={t.matter} className="border-b border-line align-top">
                    <th scope="row" className="py-4 pr-4 font-normal">
                      <span className="text-lg">{t.matter}</span>
                      {t.note && <span className="mt-1 block text-sm text-muted">{t.note}</span>}
                    </th>
                    <td className="al-num py-4 font-serif text-xl whitespace-nowrap">{t.typical}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-8 flex flex-col gap-4 border border-line bg-paper p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-serif text-xl">Fees</p>
                <p className="mt-1 text-ink-2">{p.feeSummary}</p>
              </div>
              <Link href={`/fees#${p.feesAnchor}`} className="al-btn al-btn-line shrink-0">See {p.name.toLowerCase()} fees</Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-h" className="al-container grid gap-10 py-14 md:grid-cols-[1fr_2fr] md:py-20">
        <h2 id="faq-h" className="text-3xl md:text-4xl">Common questions</h2>
        <Faqs items={p.faqs} />
      </section>

      {related.length > 0 && (
        <section aria-labelledby="rel-h" className="al-container">
          <div className="grid gap-6 border-t border-ink pt-8 md:grid-cols-[1fr_2fr]">
            <h2 id="rel-h" className="text-2xl">Further reading</h2>
            <ul>
              {related.map((r) => (
                <li key={r.slug}><Link href={`/insights/${r.slug}`} className="group block py-2"><span className="font-serif text-2xl group-hover:text-oxblood">{r.title}</span><span className="mt-1 block text-ink-2">{r.description}</span></Link></li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
