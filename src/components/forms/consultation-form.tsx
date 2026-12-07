"use client"

import { Checkbox, Field, Label, Radio, RadioGroup } from "@headlessui/react"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useMemo, useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { practices } from "@/lib/practice"
import { consultations, newRef } from "@/lib/records"
import { consultationSchema, practiceSlugs, type ConsultationInput } from "@/lib/schemas"
import { ics, isTaken, longDate, nextWeekdays, TIMES } from "@/lib/slots"
import { useToday } from "@/lib/store"
import { Err } from "./field"

function Step({ n, title, children, done }: { n: number; title: string; children: React.ReactNode; done?: string }) {
  return (
    <section aria-labelledby={`step-${n}`} className="border-t border-ink pt-6">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id={`step-${n}`} className="flex items-baseline gap-3 text-2xl md:text-3xl"><span className="al-num font-serif text-base text-oxblood">{n}.</span>{title}</h2>
        {done && <p className="text-sm text-muted">{done}</p>}
      </div>
      <div className="mt-5">{children}</div>
    </section>
  )
}

export function ConsultationForm() {
  const params = useSearchParams()
  const today = useToday()
  const days = useMemo(() => (today ? nextWeekdays(today) : []), [today])
  const [practice, setPractice] = useState<string>(practiceSlugs.find((s) => s === params.get("area")) ?? "family")
  const [dayIso, setDayIso] = useState<string | null>(null)
  const [time, setTime] = useState<string | null>(null)
  const [method, setMethod] = useState<"phone" | "video">("phone")
  const [slotError, setSlotError] = useState(false)
  const [booked, setBooked] = useState<{ ref: string } | null>(null)
  const day = days.find((d) => d.iso === dayIso) ?? days[0]
  const pName = practices.find((p) => p.slug === practice)?.name ?? ""
  const { register, control, handleSubmit, formState: { errors, isSubmitting } } = useForm<ConsultationInput>({ resolver: zodResolver(consultationSchema), defaultValues: { summary: "" } })

  async function onSubmit(data: ConsultationInput) {
    if (!time || !day) { setSlotError(true); document.getElementById("step-2")?.scrollIntoView({ block: "start" }); return }
    const ref = newRef("CON")
    const payload = { ref, practice, date: day.iso, time, method, ...data }
    const res = await fetch("/api/consultations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }).catch(() => null)
    if (res && !res.ok && res.status !== 502) return
    consultations.set((prev) => [{ ref, createdAt: new Date().toISOString(), practice, date: day.iso, time, method, name: data.name, email: data.email, phone: data.phone, summary: data.summary ?? "" }, ...prev])
    setBooked({ ref })
    window.scrollTo({ top: 0 })
  }

  if (booked && day && time) {
    return (
      <div className="border border-green bg-paper p-6 md:p-10" data-testid="consultation-booked" role="status">
        <p className="al-kicker">Call booked</p>
        <h2 className="mt-4 text-4xl">{longDate(day.iso)} at {time}</h2>
        <p className="mt-4 max-w-xl text-lg text-ink-2">A {pName.toLowerCase()} lawyer will {method === "video" ? "send a video link before the call" : "call you on the number you gave"}. Your reference is <strong className="al-num text-ink">{booked.ref}</strong>.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className="al-btn al-btn-primary" onClick={() => {
            const url = URL.createObjectURL(new Blob([ics({ ref: booked.ref, date: day.iso, time, method, practice: pName })], { type: "text/calendar" }))
            const a = document.createElement("a"); a.href = url; a.download = `ashcombe-call-${booked.ref}.ics`; a.click(); URL.revokeObjectURL(url)
          }}>Add to calendar</button>
          <Link href="/enquiry" className="al-btn al-btn-line">Send documents in advance</Link>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-12" data-testid="consultation-form">
      <Step n={1} title="What is it about?">
        <RadioGroup value={practice} onChange={(v) => { setPractice(v); setTime(null) }} aria-labelledby="step-1" className="grid grid-cols-2 gap-2 md:grid-cols-5">
          {practices.map((p) => (
            <Radio key={p.slug} value={p.slug} className="flex min-h-14 cursor-pointer items-center justify-center border border-line-2 bg-paper px-3 text-center text-[15px] data-[checked]:border-green data-[checked]:bg-green data-[checked]:text-white data-[focus]:outline-2 data-[focus]:outline-oxblood">{p.name}</Radio>
          ))}
        </RadioGroup>
      </Step>

      <Step n={2} title="Choose a time" done="Calls last 15 minutes">
        {days.length === 0 ? <div className="h-24 animate-pulse bg-parchment-2" /> : (
          <>
            <RadioGroup value={day.iso} onChange={(v) => { setDayIso(v); setTime(null) }} aria-label="Day" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-10 md:px-0">
              {days.map((d) => (
                <Radio key={d.iso} value={d.iso} aria-label={longDate(d.iso)} data-testid="day" className="flex w-[68px] shrink-0 cursor-pointer flex-col items-center border border-line-2 bg-paper py-3 data-[checked]:border-ink data-[checked]:bg-ink data-[checked]:text-parchment data-[focus]:outline-2 data-[focus]:outline-oxblood md:w-auto">
                  <span className="text-xs uppercase tracking-[0.12em] opacity-75">{d.weekday}</span>
                  <span className="al-num font-serif text-2xl">{d.day}</span>
                  <span className="text-xs">{d.month}</span>
                </Radio>
              ))}
            </RadioGroup>
            <p className="mt-6 font-serif text-xl">{longDate(day.iso)}</p>
            <RadioGroup value={time} onChange={(v) => { setTime(v); setSlotError(false) }} aria-label={`Times on ${longDate(day.iso)}`} className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-8">
              {TIMES.map((t) => {
                const taken = isTaken(practice, day.iso, t)
                return (
                  <Radio key={t} value={t} disabled={taken} aria-label={`${t}${taken ? ", unavailable" : ""}`} data-testid={taken ? "time-taken" : "time"}
                    className="al-num flex min-h-12 cursor-pointer items-center justify-center border border-line-2 bg-paper text-[15px] data-[checked]:border-oxblood data-[checked]:bg-oxblood data-[checked]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-transparent data-[disabled]:bg-transparent data-[disabled]:text-muted data-[disabled]:line-through data-[focus]:outline-2 data-[focus]:outline-oxblood">
                    {t}
                  </Radio>
                )
              })}
            </RadioGroup>
            {slotError && <p className="al-error" role="alert">Choose a time for your call</p>}
          </>
        )}
      </Step>

      <Step n={3} title="How should we speak?">
        <RadioGroup value={method} onChange={setMethod} aria-labelledby="step-3" className="grid gap-2 sm:grid-cols-2">
          {([["phone", "Phone call", "We call the number you give us"], ["video", "Video call", "A link is emailed before the call"]] as const).map(([v, t, d]) => (
            <Radio key={v} value={v} className="flex min-h-16 cursor-pointer flex-col justify-center border border-line-2 bg-paper px-4 py-3 data-[checked]:border-green data-[checked]:bg-green-wash data-[focus]:outline-2 data-[focus]:outline-oxblood">
              <span className="font-semibold">{t}</span><span className="text-sm text-muted">{d}</span>
            </Radio>
          ))}
        </RadioGroup>
      </Step>

      <Step n={4} title="Your details">
        <div className="space-y-5">
          <div>
            <label htmlFor="c-name" className="al-label">Full name</label>
            <input id="c-name" autoComplete="name" className="al-input" aria-invalid={!!errors.name} aria-describedby={errors.name ? "c-name-error" : undefined} {...register("name")} />
            <Err id="c-name-error" error={errors.name} />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="c-email" className="al-label">Email</label>
              <input id="c-email" type="email" autoComplete="email" className="al-input" aria-invalid={!!errors.email} aria-describedby={errors.email ? "c-email-error" : undefined} {...register("email")} />
              <Err id="c-email-error" error={errors.email} />
            </div>
            <div>
              <label htmlFor="c-phone" className="al-label">Phone</label>
              <input id="c-phone" type="tel" autoComplete="tel" className="al-input" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "c-phone-error" : undefined} {...register("phone")} />
              <Err id="c-phone-error" error={errors.phone} />
            </div>
          </div>
          <div>
            <label htmlFor="c-summary" className="al-label">In a sentence, what would you like to discuss? <span className="font-normal text-muted">(optional)</span></label>
            <textarea id="c-summary" rows={3} className="al-input" {...register("summary")} />
            <Err id="c-summary-error" error={errors.summary} />
          </div>
          <Controller control={control} name="consent" render={({ field }) => (
            <Field className="flex gap-3">
              <Checkbox checked={!!field.value} onChange={(v) => field.onChange(v || undefined)} id="c-consent" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "c-consent-error" : undefined}
                className="group mt-0.5 flex size-6 shrink-0 cursor-pointer items-center justify-center border border-line-2 bg-paper data-[checked]:border-green data-[checked]:bg-green data-[focus]:outline-2 data-[focus]:outline-oxblood">
                <svg className="hidden size-4 text-white group-data-[checked]:block" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" strokeWidth="2.5" /></svg>
              </Checkbox>
              <div>
                <Label className="cursor-pointer leading-relaxed text-ink-2">I understand the free call is an initial conversation, not legal advice, and that the firm will run a conflict check first.</Label>
                <Err id="c-consent-error" error={errors.consent} />
              </div>
            </Field>
          )} />
          <button type="submit" disabled={isSubmitting} className="al-btn al-btn-primary w-full sm:w-auto" data-testid="book-call">
            {time && day ? `Book ${day.weekday} ${day.day} ${day.month} at ${time}` : "Book the call"}
          </button>
        </div>
      </Step>
    </form>
  )
}
