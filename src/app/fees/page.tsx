import type { Metadata } from "next"
import Link from "next/link"
import { Monogram } from "@/components/monogram"
import { PageHead } from "@/components/page-head"
import { QuoteCalculator } from "@/components/quote-calculator"
import { feeSections } from "@/lib/fees"
import { byInitials } from "@/lib/team"

export const metadata: Metadata = { title: "Fees", description: "Our prices in full: what's included, what isn't, disbursements, stages and timescales.", alternates: { canonical: "/fees" } }

function Check({ ok }: { ok: boolean }) {
  return ok
    ? <svg className="mt-1 shrink-0 text-green" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
    : <svg className="mt-1 shrink-0 text-oxblood" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
}

export default function FeesPage() {
  return (
    <>
      <PageHead kicker="Price transparency" title="Our fees, in full." intro="What each service costs, what is included and what isn't, the third-party costs you should expect, the key stages and how long it usually takes. All prices exclude VAT unless stated." />
      <div className="al-container grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
        <nav aria-label="Fee sections" className="lg:sticky lg:top-28 lg:self-start">
          <p className="al-kicker">On this page</p>
          <ul className="mt-3 border-t border-line">
            {feeSections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="flex min-h-11 items-center border-b border-line text-[15px] hover:text-oxblood">{s.title.split(" (")[0]}</a></li>)}
            <li><a href="#quote" className="flex min-h-11 items-center border-b border-line text-[15px] font-semibold text-green hover:text-oxblood">Conveyancing quote</a></li>
          </ul>
        </nav>
        <div className="min-w-0">
          {feeSections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28 border-t border-ink pb-16 pt-8" data-testid={`fees-${s.id}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 id={`${s.id}-h`} className="text-[30px] leading-tight md:text-[40px]">{s.title}</h2>
                <Link href={`/practice-areas/${s.practice}`} className="al-link inline-flex min-h-11 items-center text-sm">About this service</Link>
              </div>
              <p className="mt-3 max-w-2xl text-lg text-ink-2">{s.basis}</p>
              <table className="mt-6 w-full max-w-2xl">
                <caption className="sr-only">{s.title} prices</caption>
                <tbody>
                  {s.priceRows.map(([k, v]) => (
                    <tr key={k} className="border-b border-line">
                      <th scope="row" className="py-3 pr-4 text-left font-normal">{k}</th>
                      <td className="al-num py-3 text-right font-serif text-lg md:text-xl">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-10 grid gap-10 md:grid-cols-2">
                <div>
                  <h3 className="text-xl">What&rsquo;s included</h3>
                  <ul className="mt-3 space-y-2.5">{s.included.map((x) => <li key={x} className="flex gap-3 text-ink-2"><Check ok />{x}</li>)}</ul>
                </div>
                <div>
                  <h3 className="text-xl">What isn&rsquo;t included</h3>
                  <ul className="mt-3 space-y-2.5">{s.excluded.map((x) => <li key={x} className="flex gap-3 text-ink-2"><Check ok={false} />{x}</li>)}</ul>
                </div>
              </div>
              <div className="mt-10 grid gap-10 md:grid-cols-2">
                <div>
                  <h3 className="text-xl">Disbursements</h3>
                  <p className="mt-1 text-sm text-muted">Costs paid to third parties on your behalf.</p>
                  <dl className="mt-3">{s.disbursements.map(([k, v]) => <div key={k} className="grid grid-cols-[1fr_auto] gap-4 border-b border-line py-2.5 text-[15px]"><dt>{k}</dt><dd className="text-right text-ink-2">{v}</dd></div>)}</dl>
                </div>
                <div>
                  <h3 className="text-xl">Key stages</h3>
                  <ol className="mt-3 space-y-2 text-[15px]">{s.stages.map((x, i) => <li key={x} className="flex gap-3"><span className="al-num w-5 shrink-0 font-serif text-oxblood">{i + 1}</span><span className="text-ink-2">{x}</span></li>)}</ol>
                </div>
              </div>
              <div className="mt-10 grid gap-6 border border-line bg-paper p-5 md:grid-cols-2 md:p-6">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">How long it takes</h3>
                  <p className="mt-2">{s.timescale}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">Who does the work</h3>
                  <ul className="mt-2 space-y-2">
                    {s.who.map((i) => { const p = byInitials(i)!; return <li key={i} className="flex items-center gap-3"><Monogram initials={i} size="sm" /><span><span className="font-semibold">{i}</span> <span className="text-ink-2">{p.role}, {p.years} {p.years === 1 ? "year" : "years"}</span></span></li> })}
                  </ul>
                </div>
              </div>
            </section>
          ))}
          <section id="quote" aria-labelledby="quote-h" className="scroll-mt-28 border-t border-ink pt-8">
            <p className="al-kicker">Instant quote</p>
            <h2 id="quote-h" className="mt-3 text-[30px] leading-tight md:text-[40px]">Conveyancing quote</h2>
            <p className="mb-8 mt-3 max-w-2xl text-lg text-ink-2">Our fixed legal fee for your price band, any supplements, VAT and estimated disbursements.</p>
            <QuoteCalculator />
          </section>
          <section className="mt-16 border-t border-line pt-8 text-ink-2">
            <h2 className="text-2xl text-ink">Complaints</h2>
            <p className="mt-3 max-w-2xl">A live firm sets out its complaints procedure here, including how to escalate a complaint. This sample firm shows no regulator or complaints scheme details.</p>
          </section>
        </div>
      </div>
    </>
  )
}
