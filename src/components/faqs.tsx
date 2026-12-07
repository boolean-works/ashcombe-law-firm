"use client"

import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react"

export function Faqs({ items }: { items: [string, string][] }) {
  return (
    <div className="border-t border-ink" data-testid="faqs">
      {items.map(([q, a]) => (
        <Disclosure key={q} as="div" className="border-b border-line">
          <DisclosureButton className="group flex min-h-16 w-full items-center justify-between gap-6 py-4 text-left font-serif text-xl">
            {q}
            <span className="relative size-4 shrink-0" aria-hidden="true">
              <span className="absolute inset-x-0 top-1/2 h-px bg-ink" />
              <span className="absolute inset-y-0 left-1/2 w-px bg-ink transition-transform group-data-[open]:scale-y-0" />
            </span>
          </DisclosureButton>
          <DisclosurePanel className="max-w-prose pb-6 leading-relaxed text-ink-2">{a}</DisclosurePanel>
        </Disclosure>
      ))}
    </div>
  )
}
