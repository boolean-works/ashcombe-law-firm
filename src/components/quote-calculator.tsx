"use client"

import { Field, Label, Radio, RadioGroup, Switch } from "@headlessui/react"
import { useState } from "react"
import { conveyancingQuote } from "@/lib/fees"

const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <Field className="flex min-h-12 items-center justify-between gap-4 border-b border-line">
      <Label className="cursor-pointer text-[15px]">{label}</Label>
      <Switch checked={checked} onChange={onChange}
        className="group relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border border-line-2 bg-parchment-2 transition-colors data-[checked]:border-green data-[checked]:bg-green">
        <span className="ml-1 size-5 rounded-full bg-white shadow transition-transform group-data-[checked]:translate-x-5" />
      </Switch>
    </Field>
  )
}

/** Conveyancing quote: fixed legal fee by price band, supplements, VAT and estimated disbursements. */
export function QuoteCalculator() {
  const [sale, setSale] = useState(false)
  const [price, setPrice] = useState(525_000)
  const [leasehold, setLeasehold] = useState(true)
  const [newBuild, setNewBuild] = useState(false)
  const [mortgage, setMortgage] = useState(true)
  const q = conveyancingQuote({ price, leasehold, newBuild, mortgage, sale })
  return (
    <div className="grid gap-px bg-line lg:grid-cols-2" data-testid="quote-calculator">
      <div className="bg-paper p-6 md:p-8">
        <RadioGroup value={sale ? "sale" : "purchase"} onChange={(v) => setSale(v === "sale")} aria-label="Transaction" className="grid grid-cols-2 border border-ink">
          {["purchase", "sale"].map((v) => (
            <Radio key={v} value={v} className="flex min-h-12 cursor-pointer items-center justify-center text-[15px] font-semibold capitalize data-[checked]:bg-ink data-[checked]:text-parchment data-[focus]:outline-2 data-[focus]:outline-oxblood">
              {v}
            </Radio>
          ))}
        </RadioGroup>
        <div className="mt-6">
          <label htmlFor="q-price" className="al-label">{sale ? "Sale price" : "Purchase price"}</label>
          <div className="relative">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">£</span>
            <input id="q-price" inputMode="numeric" className="al-input al-num pl-8 text-lg" value={price ? price.toLocaleString("en-GB") : ""}
              onChange={(e) => setPrice(Number(e.target.value.replace(/\D/g, "")) || 0)} />
          </div>
          <input type="range" min={100_000} max={2_000_000} step={5_000} value={Math.min(Math.max(price, 100_000), 2_000_000)} onChange={(e) => setPrice(Number(e.target.value))}
            aria-label="Adjust price" className="mt-4 h-11 w-full accent-[#1F3A32]" />
        </div>
        <div className="mt-2">
          <Toggle label="Leasehold" checked={leasehold} onChange={setLeasehold} />
          {!sale && <Toggle label="New build" checked={newBuild} onChange={setNewBuild} />}
          {!sale && <Toggle label="Buying with a mortgage" checked={mortgage} onChange={setMortgage} />}
        </div>
      </div>
      <div className="bg-parchment p-6 md:p-8" aria-live="polite">
        {q ? (
          <>
            <p className="al-kicker">Your estimate</p>
            <p className="al-num mt-3 font-serif text-5xl" data-testid="quote-total">{gbp(q.total)}</p>
            <p className="mt-1 text-sm text-muted">Including VAT and estimated disbursements</p>
            <table className="mt-6 w-full text-[15px]">
              <tbody>
                {q.lines.map((l) => (
                  <tr key={l.label} className="border-b border-line">
                    <th scope="row" className="py-2.5 pr-3 text-left font-normal text-ink-2">{l.label}{l.vat ? "" : " *"}</th>
                    <td className="al-num py-2.5 text-right">{gbp(l.amount)}</td>
                  </tr>
                ))}
                <tr className="border-b border-line"><th scope="row" className="py-2.5 pr-3 text-left font-normal text-ink-2">VAT at 20%</th><td className="al-num py-2.5 text-right" data-testid="quote-vat">{gbp(q.vat)}</td></tr>
                <tr><th scope="row" className="py-3 pr-3 text-left font-semibold">Total</th><td className="al-num py-3 text-right font-semibold">{gbp(q.total)}</td></tr>
              </tbody>
            </table>
            <p className="mt-4 text-sm text-muted">* Disbursements are paid to third parties and are estimates. Stamp Duty Land Tax is not included. Sample fees for a demonstration firm.</p>
          </>
        ) : (
          <p className="font-serif text-2xl">For prices above £2,000,000 we quote individually.</p>
        )}
      </div>
    </div>
  )
}
