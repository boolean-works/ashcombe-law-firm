"use client"

import { Checkbox, Field, Label, Listbox, ListboxButton, ListboxOption, ListboxOptions, Radio, RadioGroup } from "@headlessui/react"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useRef, useState } from "react"
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form"
import { practices } from "@/lib/practice"
import { localEnquiries, newRef, type Enquiry } from "@/lib/records"
import { enquirySchema, practiceSlugs, UPLOAD, type EnquiryInput } from "@/lib/schemas"
import { Err, Fieldset } from "./field"

const kb = (n: number) => (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`)
const urgencies = [
  { v: "routine", t: "Routine", d: "No deadline I know of" },
  { v: "soon", t: "Soon", d: "Within the next month" },
  { v: "urgent", t: "Urgent", d: "A deadline in the next 14 days" },
] as const

export function EnquiryForm() {
  const params = useSearchParams()
  const initialArea = practiceSlugs.find((s) => s === params.get("area"))
  const { register, control, handleSubmit, setFocus, formState: { errors, isSubmitting } } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    shouldFocusError: true,
    defaultValues: { contactPref: "email", urgency: "routine", otherParties: [{ name: "", relationship: "" }], practice: initialArea, deadline: "", otherSolicitor: "", website: "" },
  })
  const parties = useFieldArray({ control, name: "otherParties" })
  const [files, setFiles] = useState<File[]>([])
  const [fileError, setFileError] = useState<string | null>(null)
  const [drag, setDrag] = useState(false)
  const [done, setDone] = useState<{ ref: string; mode: string } | null>(null)
  const [serverError, setServerError] = useState<string | null>(null)
  const fileInput = useRef<HTMLInputElement>(null)
  const summary = useWatch({ control, name: "summary" }) ?? ""
  const urgency = useWatch({ control, name: "urgency" })

  function addFiles(list: FileList | null) {
    if (!list) return
    const next = [...files]
    for (const f of Array.from(list)) {
      if (!UPLOAD.types[f.type]) { setFileError(`${f.name}: only PDF, JPG, PNG or DOCX files`); continue }
      if (next.length >= UPLOAD.maxFiles) { setFileError(`Up to ${UPLOAD.maxFiles} files`); break }
      if (next.reduce((s, x) => s + x.size, 0) + f.size > UPLOAD.maxTotal) { setFileError(`${f.name}: files must total under ${kb(UPLOAD.maxTotal)}`); continue }
      next.push(f)
      setFileError(null)
    }
    setFiles(next)
  }

  async function onSubmit(data: EnquiryInput) {
    setServerError(null)
    const ref = newRef("ENQ")
    const parts = data.otherParties.filter((p) => p.name.trim())
    const fd = new FormData()
    fd.set("data", JSON.stringify({ ...data, otherParties: parts, ref }))
    files.forEach((f) => fd.append("files", f))
    try {
      const res = await fetch("/api/enquiries", { method: "POST", body: fd })
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; mode?: string; error?: string }
      if (!res.ok && res.status !== 502) throw new Error(json.error ?? "Something went wrong. Please try again or call us.")
      const record: Enquiry = {
        ref, createdAt: new Date().toISOString(), name: data.name, email: data.email, phone: data.phone, contactPref: data.contactPref,
        practice: data.practice, urgency: data.urgency, deadline: data.deadline || undefined, summary: data.summary, otherParties: parts,
        otherSolicitor: data.otherSolicitor || undefined, files: files.map((f) => ({ name: f.name, size: f.size, type: f.type })), status: "new",
      }
      localEnquiries.set((prev) => [record, ...prev])
      setDone({ ref, mode: json.mode ?? "demo" })
      window.scrollTo({ top: 0 })
    } catch (e) {
      setServerError(e instanceof Error ? e.message : "Something went wrong")
    }
  }

  if (done) {
    return (
      <div className="border border-green bg-paper p-6 md:p-10" data-testid="enquiry-sent" role="status">
        <p className="al-kicker">Enquiry received</p>
        <h2 className="mt-4 text-4xl">Thank you. We&rsquo;ll reply within one working day.</h2>
        <p className="mt-4 max-w-xl text-lg text-ink-2">Your reference is <strong className="al-num font-semibold text-ink">{done.ref}</strong>. We run a conflict check before anyone reads the details, then a lawyer will contact you.</p>
        <p className="mt-4 text-sm text-muted">Sample firm: {done.mode === "live" ? "the enquiry was sent to the firm's inbox." : "nothing was sent to a real firm. The enquiry is saved in this browser and appears in the firm admin."}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/consultation" className="al-btn al-btn-primary">Book a free call as well</Link>
          <Link href="/" className="al-btn al-btn-line">Back to home</Link>
        </div>
      </div>
    )
  }

  const errId = (k: string) => `${k}-error`
  return (
    <form onSubmit={handleSubmit(onSubmit, () => setServerError(null))} noValidate className="space-y-12" data-testid="enquiry-form">
      <Fieldset n="01" title="About you" hint="So we can reply.">
        <div>
          <label htmlFor="name" className="al-label">Full name</label>
          <input id="name" autoComplete="name" className="al-input" aria-invalid={!!errors.name} aria-describedby={errors.name ? errId("name") : undefined} {...register("name")} />
          <Err id={errId("name")} error={errors.name} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="al-label">Email</label>
            <input id="email" type="email" autoComplete="email" inputMode="email" className="al-input" aria-invalid={!!errors.email} aria-describedby={errors.email ? errId("email") : undefined} {...register("email")} />
            <Err id={errId("email")} error={errors.email} />
          </div>
          <div>
            <label htmlFor="phone" className="al-label">Phone</label>
            <input id="phone" type="tel" autoComplete="tel" inputMode="tel" className="al-input" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? errId("phone") : undefined} {...register("phone")} />
            <Err id={errId("phone")} error={errors.phone} />
          </div>
        </div>
        <Controller control={control} name="contactPref" render={({ field }) => (
          <RadioGroup value={field.value} onChange={field.onChange} aria-label="How should we contact you?">
            <p className="al-label" aria-hidden="true">How should we contact you?</p>
            <div className="grid grid-cols-2 border border-line-2">
              {(["email", "phone"] as const).map((v) => (
                <Radio key={v} value={v} className="flex min-h-12 cursor-pointer items-center justify-center gap-2 text-[15px] data-[checked]:bg-green data-[checked]:text-white data-[focus]:outline-2 data-[focus]:outline-oxblood">{v === "email" ? "By email" : "By phone"}</Radio>
              ))}
            </div>
          </RadioGroup>
        )} />
      </Fieldset>

      <Fieldset n="02" title="Your matter" hint="A short summary is enough. Please don't include anything you'd rather say on the phone.">
        <Controller control={control} name="practice" render={({ field }) => (
          <Field>
            <Label className="al-label">Area of law</Label>
            <Listbox value={field.value ?? null} onChange={field.onChange}>
              <ListboxButton id="practice" className="al-input flex items-center justify-between text-left" aria-invalid={!!errors.practice} aria-describedby={errors.practice ? errId("practice") : undefined}
                ref={field.ref}>
                <span className={field.value ? "" : "text-muted"}>{practices.find((p) => p.slug === field.value)?.name ?? "Choose an area"}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
              </ListboxButton>
              <ListboxOptions anchor="bottom start" className="z-50 w-[var(--button-width)] border border-line-2 bg-paper py-1 shadow-lg [--anchor-gap:4px] focus:outline-none">
                {practices.map((p) => (
                  <ListboxOption key={p.slug} value={p.slug} className="flex min-h-11 cursor-pointer items-center px-4 data-[focus]:bg-green-wash data-[selected]:font-semibold">{p.name}</ListboxOption>
                ))}
                <ListboxOption value="" disabled className="px-4 py-2 text-sm text-muted">Not sure? Choose the closest; we&rsquo;ll route it.</ListboxOption>
              </ListboxOptions>
            </Listbox>
            <Err id={errId("practice")} error={errors.practice} />
          </Field>
        )} />
        <Controller control={control} name="urgency" render={({ field }) => (
          <RadioGroup value={field.value} onChange={field.onChange} aria-label="How urgent is it?">
            <p className="al-label" aria-hidden="true">How urgent is it?</p>
            <div className="grid gap-2 sm:grid-cols-3">
              {urgencies.map((u) => (
                <Radio key={u.v} value={u.v} className="flex min-h-16 cursor-pointer flex-col justify-center border border-line-2 bg-paper px-4 py-3 data-[checked]:border-green data-[checked]:bg-green-wash data-[focus]:outline-2 data-[focus]:outline-oxblood">
                  <span className="font-semibold">{u.t}</span>
                  <span className="text-sm text-muted">{u.d}</span>
                </Radio>
              ))}
            </div>
          </RadioGroup>
        )} />
        {urgency !== "routine" && (
          <div>
            <label htmlFor="deadline" className="al-label">Deadline date, if you know it</label>
            <input id="deadline" type="date" className="al-input sm:max-w-xs" {...register("deadline")} />
          </div>
        )}
        <div>
          <label htmlFor="summary" className="al-label">What has happened, and what would you like to achieve?</label>
          <textarea id="summary" rows={6} className="al-input" aria-invalid={!!errors.summary} aria-describedby={`summary-count${errors.summary ? ` ${errId("summary")}` : ""}`} {...register("summary")} />
          <div className="flex justify-between gap-4">
            <Err id={errId("summary")} error={errors.summary} />
            <p id="summary-count" className={`al-help al-num ml-auto ${summary.length > 2000 ? "text-oxblood" : ""}`}>{summary.length.toLocaleString("en-GB")} / 2,000</p>
          </div>
        </div>
      </Fieldset>

      <Fieldset n="03" title="Conflict check" hint="We must check we don't already act for anyone involved before we can read your enquiry in full.">
        <div className="space-y-3" data-testid="other-parties">
          <p className="al-label">Other people or organisations involved</p>
          {parties.fields.map((f, i) => (
            <div key={f.id} className="grid gap-2 border border-line bg-paper p-3 sm:grid-cols-[1.3fr_1fr_auto] sm:items-start">
              <div>
                <label htmlFor={`party-${i}`} className="sr-only">Name of party {i + 1}</label>
                <input id={`party-${i}`} placeholder="Full name or company" className="al-input" aria-invalid={!!errors.otherParties?.[i]?.name} {...register(`otherParties.${i}.name`)} />
                <Err id={`party-${i}-error`} error={errors.otherParties?.[i]?.name} />
              </div>
              <div>
                <label htmlFor={`rel-${i}`} className="sr-only">Their relationship to you</label>
                <input id={`rel-${i}`} placeholder="e.g. employer, spouse, seller" className="al-input" {...register(`otherParties.${i}.relationship`)} />
              </div>
              <button type="button" onClick={() => parties.remove(i)} className="min-h-12 px-3 text-sm text-oxblood underline underline-offset-4" aria-label={`Remove party ${i + 1}`}>Remove</button>
            </div>
          ))}
          {parties.fields.length < 5 && (
            <button type="button" onClick={() => { parties.append({ name: "", relationship: "" }); setTimeout(() => setFocus(`otherParties.${parties.fields.length}.name`), 0) }} className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-green" data-testid="add-party">
              <span aria-hidden="true">+</span> Add another person or organisation
            </button>
          )}
        </div>
        <div>
          <label htmlFor="otherSolicitor" className="al-label">Do they have a solicitor? <span className="font-normal text-muted">(optional)</span></label>
          <input id="otherSolicitor" className="al-input" placeholder="Firm name, if known" {...register("otherSolicitor")} />
        </div>
      </Fieldset>

      <Fieldset n="04" title="Documents" hint={`Optional. Up to ${UPLOAD.maxFiles} files, ${kb(UPLOAD.maxTotal)} in total: PDF, JPG, PNG or DOCX.`}>
        <div
          onDragOver={(e) => { e.preventDefault(); setDrag(true) }} onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files) }}
          className={`flex flex-col items-center justify-center gap-3 border border-dashed px-6 py-10 text-center transition-colors ${drag ? "border-green bg-green-wash" : "border-line-2 bg-paper"}`}>
          <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" className="text-green"><path d="M12 16V4m0 0l-4 4m4-4l4 4M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
          <p className="text-ink-2">Drag files here, or</p>
          <button type="button" onClick={() => fileInput.current?.click()} className="al-btn al-btn-line">Choose files</button>
          <input ref={fileInput} id="files" type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.docx" className="sr-only" aria-label="Upload documents" data-testid="file-input"
            onChange={(e) => { addFiles(e.target.files); e.target.value = "" }} />
        </div>
        {fileError && <p className="al-error" role="alert">{fileError}</p>}
        {files.length > 0 && (
          <ul className="divide-y divide-line border border-line bg-paper" data-testid="file-list">
            {files.map((f, i) => (
              <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-3 px-4 py-2">
                <span className="min-w-0 truncate"><span className="mr-2 text-xs font-semibold text-oxblood">{UPLOAD.types[f.type]}</span>{f.name} <span className="text-sm text-muted">· {kb(f.size)}</span></span>
                <button type="button" onClick={() => setFiles(files.filter((_, j) => j !== i))} className="min-h-11 shrink-0 px-2 text-sm text-oxblood underline underline-offset-4" aria-label={`Remove ${f.name}`}>Remove</button>
              </li>
            ))}
          </ul>
        )}
        <p className="text-sm text-muted">Files are sent over an encrypted connection and are only opened after the conflict check.</p>
      </Fieldset>

      <Fieldset n="05" title="Before you send">
        {([
          ["consentPrivacy", <>I have read the <Link href="/privacy" className="al-link">privacy notice</Link> and agree to Ashcombe Law using these details to respond to my enquiry.</>],
          ["consentNoAdvice", "I understand that sending this enquiry does not make me a client, and that nothing is legal advice until the firm confirms in writing that it will act."],
        ] as const).map(([name, text]) => (
          <Controller key={name} control={control} name={name} render={({ field }) => (
            <Field className="flex gap-3">
              <Checkbox checked={!!field.value} onChange={(v) => field.onChange(v || undefined)} ref={field.ref} id={name}
                aria-invalid={!!errors[name]} aria-describedby={errors[name] ? errId(name) : undefined}
                className="group mt-0.5 flex size-6 shrink-0 cursor-pointer items-center justify-center border border-line-2 bg-paper data-[checked]:border-green data-[checked]:bg-green data-[focus]:outline-2 data-[focus]:outline-oxblood">
                <svg className="hidden size-4 text-white group-data-[checked]:block" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" strokeWidth="2.5" /></svg>
              </Checkbox>
              <div>
                <Label className="cursor-pointer leading-relaxed text-ink-2">{text}</Label>
                <Err id={errId(name)} error={errors[name]} />
              </div>
            </Field>
          )} />
        ))}
        <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-px w-px" {...register("website")} />
        {serverError && <p className="border border-oxblood bg-oxblood-wash px-4 py-3 text-oxblood" role="alert">{serverError}</p>}
        <button type="submit" disabled={isSubmitting} className="al-btn al-btn-accent w-full sm:w-auto" data-testid="send-enquiry">
          {isSubmitting ? "Sending securely…" : "Send enquiry securely"}
        </button>
      </Fieldset>
    </form>
  )
}
