import Link from "next/link"
import { firm, nav } from "@/lib/site"
import { practices } from "@/lib/practice"
import { Wordmark } from "./logo"

export function SiteFooter() {
  return (
    <footer className="mt-28 bg-green text-parchment">
      <div className="al-container grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Wordmark light />
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-parchment/80">Clear, careful advice for individuals and small businesses.</p>
          <p className="mt-4 text-sm text-parchment/70">{firm.office}</p>
        </div>
        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#D9B8BB]">Practice areas</h2>
          <ul className="mt-3">
            {practices.map((p) => <li key={p.slug}><Link href={`/practice-areas/${p.slug}`} className="inline-flex min-h-11 items-center hover:underline">{p.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#D9B8BB]">The firm</h2>
          <ul className="mt-3">
            {[...nav.filter((n) => n.href !== "/practice-areas"), { href: "/consultation", label: "Book a free call" }, { href: "/admin", label: "Firm admin" }].map((n) => (
              <li key={n.href}><Link href={n.href} className="inline-flex min-h-11 items-center hover:underline">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#D9B8BB]">Contact</h2>
          <ul className="mt-3">
            <li><a href={firm.phoneHref} className="al-num inline-flex min-h-11 items-center hover:underline">{firm.phoneDisplay}</a></li>
            <li><a href={`mailto:${firm.email}`} className="inline-flex min-h-11 items-center hover:underline">{firm.email}</a></li>
            <li className="flex min-h-11 items-center text-parchment/80">{firm.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-parchment/15">
        <div className="al-container space-y-3 py-7 text-sm text-parchment/75">
          <p className="font-serif text-base text-parchment">Sample firm. Nothing on this site is legal advice.</p>
          <p>A live firm shows its regulatory status, complaints procedure and professional indemnity details here. This demonstration site deliberately shows none.</p>
          <div className="flex flex-col gap-2 pt-2 md:flex-row md:justify-between">
            <p>Ashcombe Law is a Boolean Works product · <a href="https://booleanworks.com" className="underline underline-offset-4">booleanworks.com</a></p>
            <p>Business details shown are sample content.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
