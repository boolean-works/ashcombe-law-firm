"use client"

import { Dialog, DialogPanel, DialogTitle, Listbox, ListboxButton, ListboxOption, ListboxOptions, Radio, RadioGroup, Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react"
import { useMemo, useState } from "react"
import { checkConflicts, type ConflictHit } from "@/lib/conflicts"
import { practiceBySlug, practices } from "@/lib/practice"
import { consultations, enquiryEdits, localEnquiries, seedEnquiries, type Enquiry, type EnquiryStatus } from "@/lib/records"
import { longDate } from "@/lib/slots"
import { useHydrated } from "@/lib/store"
import { team } from "@/lib/team"

const STATUS: Record<EnquiryStatus, { label: string; cls: string }> = {
  new: { label: "New", cls: "bg-amber-wash text-amber" },
  checking: { label: "Conflict check", cls: "bg-parchment-2 text-ink-2" },
  accepted: { label: "Accepted", cls: "bg-green-wash text-green" },
  declined: { label: "Declined", cls: "bg-oxblood-wash text-oxblood" },
  referred: { label: "Referred", cls: "bg-parchment-2 text-muted" },
}
const URGENCY = { routine: "Routine", soon: "Soon", urgent: "Urgent" } as const
const dt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/London" })
const kb = (n: number) => `${Math.max(1, Math.round(n / 1024))} KB`

function conflictsFor(e: Enquiry): ConflictHit[] {
  return checkConflicts([e.name, ...e.otherParties.map((p) => p.name)]).filter((h) => !(h.party === e.name && h.entry.role === "client"))
}

function Pick<T extends string>({ label, value, onChange, options, id }: { label: string; value: T; onChange: (v: T) => void; options: [T, string][]; id: string }) {
  return (
    <Listbox value={value} onChange={onChange}>
      <ListboxButton id={id} aria-label={label} className="al-input flex w-auto min-w-[200px] items-center justify-between gap-3 text-left text-[15px]">
        {options.find(([v]) => v === value)?.[1]}
        <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
      </ListboxButton>
      <ListboxOptions anchor="bottom start" className="z-50 w-[var(--button-width)] border border-line-2 bg-paper py-1 shadow-lg [--anchor-gap:4px] focus:outline-none">
        {options.map(([v, t]) => <ListboxOption key={v} value={v} className="flex min-h-11 cursor-pointer items-center px-3 text-[15px] data-[focus]:bg-green-wash data-[selected]:font-semibold">{t}</ListboxOption>)}
      </ListboxOptions>
    </Listbox>
  )
}

function Detail({ e, onClose }: { e: Enquiry; onClose: () => void }) {
  const hits = conflictsFor(e)
  const [status, setStatus] = useState<EnquiryStatus>(e.status)
  const [assignee, setAssignee] = useState(e.assignee ?? "")
  const [notes, setNotes] = useState(e.notes ?? "")
  const save = () => {
    enquiryEdits.set((prev) => ({ ...prev, [e.ref]: { status, assignee: assignee || undefined, notes } }))
    onClose()
  }
  return (
    <DialogPanel className="fixed inset-y-0 right-0 flex w-full max-w-2xl flex-col overflow-y-auto bg-parchment shadow-2xl" data-testid="enquiry-detail">
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-parchment px-6 py-4">
        <div>
          <p className="al-num text-sm text-muted">{e.ref} · {dt.format(new Date(e.createdAt))}</p>
          <DialogTitle className="font-serif text-2xl">{e.name}</DialogTitle>
        </div>
        <button type="button" onClick={onClose} className="inline-flex size-11 items-center justify-center" aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.5" /></svg>
        </button>
      </div>
      <div className="space-y-8 px-6 py-6">
        <section aria-labelledby="cc-h" className={`border p-5 ${hits.length ? "border-oxblood bg-oxblood-wash" : "border-green bg-green-wash"}`} data-testid="conflict-panel">
          <h3 id="cc-h" className="font-serif text-xl">{hits.length ? `Conflict check: ${hits.length} ${hits.length === 1 ? "match" : "matches"}` : "Conflict check: clear"}</h3>
          {hits.length ? (
            <ul className="mt-3 space-y-2 text-[15px]">
              {hits.map((h, i) => (
                <li key={i}><strong>{h.party}</strong> {h.kind === "exact" ? "matches" : "may match"} <strong>{h.entry.name}</strong>, {h.entry.role} on matter {h.entry.matter} ({h.entry.practice})</li>
              ))}
            </ul>
          ) : <p className="mt-2 text-[15px] text-ink-2">No matches for the enquirer or the {e.otherParties.length} other {e.otherParties.length === 1 ? "party" : "parties"} in the client and matter register.</p>}
          <p className="mt-3 text-xs text-muted">Checked against {e.otherParties.length + 1} names, normalised for case, titles and company suffixes.</p>
        </section>
        <dl className="grid gap-x-6 gap-y-3 text-[15px] sm:grid-cols-[150px_1fr]">
          <dt className="text-muted">Area</dt><dd>{practiceBySlug(e.practice)?.name}</dd>
          <dt className="text-muted">Urgency</dt><dd>{URGENCY[e.urgency]}{e.deadline ? `, deadline ${longDate(e.deadline)}` : ""}</dd>
          <dt className="text-muted">Contact</dt><dd>{e.email} · <span className="al-num">{e.phone}</span> (prefers {e.contactPref})</dd>
          <dt className="text-muted">Other parties</dt><dd>{e.otherParties.length ? e.otherParties.map((p) => `${p.name}${p.relationship ? ` (${p.relationship})` : ""}`).join("; ") : "None given"}</dd>
          {e.otherSolicitor && <><dt className="text-muted">Their solicitor</dt><dd>{e.otherSolicitor}</dd></>}
          <dt className="text-muted">Documents</dt><dd>{e.files.length ? e.files.map((f) => `${f.name} (${kb(f.size)})`).join(", ") : "None"}</dd>
        </dl>
        <section aria-labelledby="sum-h">
          <h3 id="sum-h" className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">Summary</h3>
          <p className="mt-2 whitespace-pre-line leading-relaxed">{e.summary}</p>
        </section>
        <section aria-labelledby="act-h" className="border-t border-ink pt-6">
          <h3 id="act-h" className="font-serif text-xl">Triage</h3>
          <RadioGroup value={status} onChange={setStatus} aria-label="Status" className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {(Object.keys(STATUS) as EnquiryStatus[]).map((s) => (
              <Radio key={s} value={s} className="flex min-h-11 cursor-pointer items-center justify-center border border-line-2 bg-paper px-2 text-center text-sm data-[checked]:border-ink data-[checked]:bg-ink data-[checked]:text-parchment data-[focus]:outline-2 data-[focus]:outline-oxblood">{STATUS[s].label}</Radio>
            ))}
          </RadioGroup>
          <div className="mt-4 grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center">
            <label htmlFor="assignee" className="al-label mb-0">Assign to</label>
            <Pick id="assignee" label="Assign to" value={assignee} onChange={setAssignee}
              options={[["", "Unassigned"], ...team.filter((p) => p.practice.includes(e.practice)).map((p) => [p.initials, `${p.initials} · ${p.role}`] as [string, string])]} />
          </div>
          <label htmlFor="notes" className="al-label mt-4">Internal note</label>
          <textarea id="notes" rows={3} className="al-input" value={notes} onChange={(ev) => setNotes(ev.target.value)} />
          <div className="mt-5 flex gap-3">
            <button type="button" onClick={save} className="al-btn al-btn-primary" data-testid="save-triage">Save</button>
            <button type="button" onClick={onClose} className="al-btn al-btn-line">Cancel</button>
          </div>
        </section>
      </div>
    </DialogPanel>
  )
}

export function Triage() {
  const hydrated = useHydrated()
  const local = localEnquiries.useValue()
  const edits = enquiryEdits.useValue()
  const calls = consultations.useValue()
  const all = useMemo(() => [...local, ...seedEnquiries].map((e) => ({ ...e, ...(edits[e.ref] ?? {}) })), [local, edits])
  const [status, setStatus] = useState<"all" | EnquiryStatus>("all")
  const [area, setArea] = useState("all")
  const [open, setOpen] = useState<string | null>(null)
  const rows = all.filter((e) => (status === "all" || e.status === status) && (area === "all" || e.practice === area))
  const current = all.find((e) => e.ref === open)
  const counts = (Object.keys(STATUS) as EnquiryStatus[]).map((s) => [s, all.filter((e) => e.status === s).length] as const)

  return (
    <TabGroup>
      <TabList className="flex gap-6 border-b border-line">
        {["Enquiries", "Free calls"].map((t, i) => (
          <Tab key={t} className="-mb-px min-h-12 border-b-2 border-transparent text-[15px] font-semibold text-muted data-[selected]:border-oxblood data-[selected]:text-ink data-[focus]:outline-2 data-[focus]:outline-oxblood">
            {t} {hydrated && <span className="al-num ml-1 text-sm font-normal text-muted">{i === 0 ? all.length : calls.length}</span>}
          </Tab>
        ))}
      </TabList>
      <TabPanels className="pt-6">
        <TabPanel>
          <dl className="grid grid-cols-2 gap-px bg-line sm:grid-cols-5">
            {counts.map(([s, n]) => (
              <div key={s} className="bg-paper px-4 py-3">
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{STATUS[s].label}</dt>
                <dd className="al-num mt-1 font-serif text-3xl">{n}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Pick id="f-status" label="Filter by status" value={status} onChange={setStatus} options={[["all", "All statuses"], ...(Object.keys(STATUS) as EnquiryStatus[]).map((s) => [s, STATUS[s].label] as [EnquiryStatus, string])]} />
            <Pick id="f-area" label="Filter by area" value={area} onChange={setArea} options={[["all", "All areas"], ...practices.map((p) => [p.slug, p.name] as [string, string])]} />
            <p className="text-sm text-muted">{rows.length} shown</p>
          </div>
          <ul className="mt-6 border-t border-ink" data-testid="enquiry-list">
            {rows.map((e) => {
              const hits = conflictsFor(e)
              return (
                <li key={e.ref} className="min-w-0 border-b border-line">
                  <button type="button" onClick={() => setOpen(e.ref)} data-testid="enquiry-row" data-ref={e.ref}
                    className="grid w-full min-w-0 gap-2 py-4 text-left transition-colors hover:bg-paper md:grid-cols-[110px_1.2fr_130px_110px_150px_120px] md:items-center md:gap-4 md:px-2">
                    <span className="al-num text-sm text-muted">{e.ref}</span>
                    <span className="min-w-0"><span className="font-serif text-lg">{e.name}</span><span className="block truncate text-sm text-ink-2">{e.summary}</span></span>
                    <span className="text-[15px]">{practiceBySlug(e.practice)?.name}</span>
                    <span className={`text-sm ${e.urgency === "urgent" ? "font-semibold text-oxblood" : "text-ink-2"}`}>{URGENCY[e.urgency]}</span>
                    <span className={`text-sm ${hits.length ? "font-semibold text-oxblood" : "text-green"}`} data-testid="conflict-flag">{hits.length ? `⚠ ${hits.length} possible conflict${hits.length > 1 ? "s" : ""}` : "✓ No conflicts"}</span>
                    <span><span className={`inline-block px-2 py-1 text-xs font-semibold ${STATUS[e.status].cls}`} data-testid="status-pill">{STATUS[e.status].label}</span>{e.assignee && <span className="ml-2 text-sm text-muted">{e.assignee}</span>}</span>
                  </button>
                </li>
              )
            })}
            {rows.length === 0 && <li className="py-10 text-center text-muted">No enquiries match these filters.</li>}
          </ul>
        </TabPanel>
        <TabPanel>
          {calls.length === 0 ? <p className="border border-dashed border-line-2 bg-paper p-8 text-center text-muted">No calls booked in this browser yet. Book one from the consultation page.</p> : (
            <ul className="border-t border-ink" data-testid="calls-list">
              {calls.map((c) => (
                <li key={c.ref} className="grid gap-1 border-b border-line py-4 md:grid-cols-[220px_1fr_160px_120px] md:items-center md:gap-4">
                  <span className="font-serif text-lg">{longDate(c.date)}, {c.time}</span>
                  <span>{c.name} <span className="text-sm text-muted">· {c.email} · {c.phone}</span></span>
                  <span className="text-[15px]">{practiceBySlug(c.practice)?.name}</span>
                  <span className="text-sm capitalize text-ink-2">{c.method}</span>
                </li>
              ))}
            </ul>
          )}
        </TabPanel>
      </TabPanels>
      <Dialog open={!!current} onClose={() => setOpen(null)} className="relative z-50">
        <div className="fixed inset-0 bg-ink/40" aria-hidden="true" />
        {current && <Detail key={current.ref} e={current} onClose={() => setOpen(null)} />}
      </Dialog>
    </TabGroup>
  )
}
