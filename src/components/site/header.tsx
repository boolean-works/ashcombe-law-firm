"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react"
import { firm, nav } from "@/lib/site"
import { Wordmark } from "./logo"

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-parchment/95 backdrop-blur supports-[backdrop-filter]:bg-parchment/85">
      <div className="al-container flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="Ashcombe Law home"><Wordmark /></Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => {
            const active = pathname.startsWith(n.href)
            return (
              <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-11 items-center px-3 text-[15px] transition-colors hover:text-oxblood ${active ? "text-oxblood" : "text-ink-2"}`}>
                {n.label}
              </Link>
            )
          })}
        </nav>
        <div className="hidden items-center gap-4 lg:flex">
          <a href={firm.phoneHref} className="al-num text-[15px] text-ink-2 hover:text-oxblood">{firm.phoneDisplay}</a>
          <Link href="/consultation" className="al-btn al-btn-primary">Book a free call</Link>
        </div>
        <button type="button" onClick={() => setOpen(true)} className="inline-flex size-11 items-center justify-center lg:hidden" aria-label="Open menu">
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.5" /></svg>
        </button>
      </div>
      <Dialog open={open} onClose={setOpen} className="relative z-50 lg:hidden">
        <div className="fixed inset-0 bg-ink/40" aria-hidden="true" />
        <DialogPanel className="fixed inset-y-0 right-0 flex w-[min(88vw,360px)] flex-col bg-parchment px-6 py-5">
          <div className="flex items-center justify-between">
            <DialogTitle className="font-serif text-xl">Menu</DialogTitle>
            <button type="button" onClick={() => setOpen(false)} className="inline-flex size-11 items-center justify-center" aria-label="Close menu">
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.5" /></svg>
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-6 flex flex-col border-t border-line">
            {[{ href: "/", label: "Home" }, ...nav, { href: "/consultation", label: "Book a free call" }, { href: "/admin", label: "Firm admin" }].map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="flex min-h-14 items-center border-b border-line font-serif text-xl">{n.label}</Link>
            ))}
          </nav>
          <div className="mt-auto space-y-1 pt-6 text-sm text-muted">
            <a href={firm.phoneHref} className="al-num block py-2 text-base text-ink">{firm.phoneDisplay}</a>
            <p>{firm.hours}</p>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  )
}
