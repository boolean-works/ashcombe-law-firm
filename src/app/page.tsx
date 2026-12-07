import Link from "next/link"
import { ReviewsWidget } from "@/components/reviews-widget"
import { Monogram } from "@/components/monogram"
import { insights } from "@/lib/insights"
import { practices } from "@/lib/practice"
import { team } from "@/lib/team"

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })

export default function Home() {
  return (
    <>
      <section className="al-container grid gap-12 pt-14 pb-16 md:pt-24 md:pb-24 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
        <div>
          <p className="al-kicker">Solicitors · City of London</p>
          <h1 className="mt-6 text-[44px] leading-[1.04] md:text-[76px]">
            Clear advice when it <em className="text-oxblood">matters</em> most.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-2 md:text-xl">
            Family, employment, property, wills and immigration. Fees published before you instruct us, a named lawyer from the first call, and plain English throughout.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/consultation" className="al-btn al-btn-primary">Book a free 15-minute call</Link>
            <Link href="/enquiry" className="al-btn al-btn-line">Send a secure enquiry</Link>
          </div>
        </div>
        <aside className="self-end border-t border-ink pt-6 lg:mb-2" aria-label="At a glance">
          <dl className="divide-y divide-line">
            {[
              ["Free first call", "15 minutes with a lawyer, by phone or video"],
              ["Fees up front", "Fixed fees or written estimates before work starts"],
              ["Replies within one working day", "To every enquiry, even if we can’t help"],
            ].map(([t, d]) => (
              <div key={t} className="grid gap-1 py-4 md:grid-cols-[180px_1fr] md:gap-6">
                <dt className="font-serif text-lg">{t}</dt>
                <dd className="text-ink-2">{d}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section aria-labelledby="areas-h" className="border-t border-line bg-paper">
        <div className="al-container py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="al-kicker">Practice areas</p>
              <h2 id="areas-h" className="mt-4 text-[34px] leading-tight md:text-5xl">How we can help</h2>
            </div>
            <Link href="/practice-areas" className="al-link inline-flex min-h-11 items-center text-[15px]">All practice areas</Link>
          </div>
          <ol className="mt-10 border-t border-ink">
            {practices.map((p, i) => (
              <li key={p.slug} className="border-b border-line">
                <Link href={`/practice-areas/${p.slug}`} className="group grid gap-2 py-7 md:grid-cols-[80px_1fr_1.3fr_40px] md:items-baseline md:gap-8">
                  <span className="al-num font-serif text-lg text-oxblood">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-serif text-[28px] leading-tight transition-colors group-hover:text-oxblood md:text-[34px]">{p.name}</span>
                  <span className="text-ink-2">{p.short}</span>
                  <span className="hidden justify-self-end text-xl transition-transform group-hover:translate-x-1 md:block" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="how-h" className="al-container py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <p className="al-kicker">How we work</p>
            <h2 id="how-h" className="mt-4 text-[34px] leading-tight md:text-5xl">No surprises on cost or progress.</h2>
          </div>
          <div className="grid gap-10 md:grid-cols-3">
            {[
              ["Talk to a lawyer first", "Your free call is with a qualified lawyer, not a sales team. We tell you honestly whether we can help."],
              ["Know the cost in writing", "Fixed fees where the work is predictable, and written estimates with stages where it is not."],
              ["Hear from us first", "A named lawyer and an update at every stage, so you never have to chase."],
            ].map(([t, d], i) => (
              <div key={t} className="border-t border-ink pt-5">
                <p className="al-num font-serif text-oxblood">{["i", "ii", "iii"][i]}.</p>
                <h3 className="mt-3 text-2xl">{t}</h3>
                <p className="mt-3 leading-relaxed text-ink-2">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="fees-h" className="bg-green text-parchment">
        <div className="al-container grid gap-10 py-16 md:grid-cols-[1.4fr_1fr] md:items-center md:py-20">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#D9B8BB]">Price transparency</p>
            <h2 id="fees-h" className="mt-4 text-[34px] leading-tight md:text-5xl">Our fees, published in full.</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-parchment/85">Conveyancing, probate, employment tribunal claims and immigration: what is included, what isn&rsquo;t, disbursements, stages and timescales. Work out a conveyancing quote in seconds.</p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link href="/fees" className="al-btn bg-parchment text-green hover:bg-white">See all fees</Link>
            <Link href="/fees#quote" className="al-btn border border-parchment/50 text-parchment hover:bg-parchment/10">Conveyancing quote</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="team-h" className="al-container py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="al-kicker">The team</p>
            <h2 id="team-h" className="mt-4 text-[34px] leading-tight md:text-5xl">Eight lawyers, one standard.</h2>
          </div>
          <Link href="/team" className="al-link inline-flex min-h-11 items-center text-[15px]">Meet the team</Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
          {team.slice(0, 4).map((p) => (
            <li key={p.initials} className="border-t border-line pt-5">
              <Monogram initials={p.initials} />
              <p className="mt-4 font-serif text-xl">{p.initials}</p>
              <p className="text-sm text-muted">{p.role}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="ins-h" className="border-t border-line bg-paper">
        <div className="al-container py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="al-kicker">Insights</p>
              <h2 id="ins-h" className="mt-4 text-[34px] leading-tight md:text-5xl">Plain-English guides</h2>
            </div>
            <Link href="/insights" className="al-link inline-flex min-h-11 items-center text-[15px]">All insights</Link>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {insights.slice(0, 3).map((a) => (
              <article key={a.slug} className="border-t border-ink pt-5">
                <p className="text-sm text-muted"><time dateTime={a.date}>{dateFmt.format(new Date(a.date))}</time> · {a.minutes} min read</p>
                <h3 className="mt-3 text-2xl leading-snug"><Link href={`/insights/${a.slug}`} className="hover:text-oxblood">{a.title}</Link></h3>
                <p className="mt-3 leading-relaxed text-ink-2">{a.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="al-container pt-16 md:pt-24" aria-label="Reviews"><ReviewsWidget /></section>
    </>
  )
}
