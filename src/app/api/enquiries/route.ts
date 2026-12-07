import { z } from "zod"
import { practiceBySlug } from "@/lib/practice"
import { enquirySchema } from "@/lib/schemas"
import { inspectFiles } from "@/lib/server/files"
import { dispatch } from "@/lib/server/notify"
import { clientIp, limited } from "@/lib/server/rate-limit"

const payload = enquirySchema.extend({ ref: z.string().regex(/^ENQ-[A-Z0-9]{6}$/) })

/**
 * Secure enquiry: multipart form with a JSON `data` field and up to 3 `files`.
 * Rate limited, honeypot-protected, validated with the same zod schema as the form, and files are
 * checked by type, size and magic bytes. Demo mode answers { mode: "demo" } without storing anything.
 */
export async function POST(req: Request) {
  if (limited(`enq:${clientIp(req)}`, 8, 60 * 60_000)) return Response.json({ error: "Too many enquiries from this connection. Please call us instead." }, { status: 429 })
  let form: FormData
  try { form = await req.formData() } catch { return Response.json({ error: "Invalid form data" }, { status: 400 }) }
  let raw: unknown
  try { raw = JSON.parse(String(form.get("data") ?? "")) } catch { return Response.json({ error: "Invalid enquiry" }, { status: 400 }) }
  const parsed = payload.safeParse(raw)
  if (!parsed.success) return Response.json({ error: parsed.error.issues[0]?.message ?? "Invalid enquiry" }, { status: 422 })
  const e = parsed.data
  if (e.website) return Response.json({ ok: true, mode: "demo" }) // bot: pretend success

  const files = form.getAll("files").filter((f): f is File => f instanceof File && f.size > 0)
  const checked = await inspectFiles(files)
  if (!checked.ok) return Response.json({ error: checked.error }, { status: 422 })

  const meta = { ref: e.ref, practice: e.practice, urgency: e.urgency, deadline: e.deadline || null, otherParties: e.otherParties, otherSolicitor: e.otherSolicitor || null, files: files.map((f) => ({ name: f.name, size: f.size, type: f.type })), contact: { name: e.name, email: e.email, phone: e.phone, prefers: e.contactPref } }
  const text = [
    `Enquiry ${e.ref}: ${practiceBySlug(e.practice)?.name} (${e.urgency}${e.deadline ? `, deadline ${e.deadline}` : ""})`,
    ``, `CONFLICT CHECK FIRST. Other parties: ${e.otherParties.map((p) => `${p.name}${p.relationship ? ` (${p.relationship})` : ""}`).join("; ") || "none given"}`,
    `Other side's solicitor: ${e.otherSolicitor || "not given"}`, ``,
    `Name: ${e.name}`, `Email: ${e.email}`, `Phone: ${e.phone} (prefers ${e.contactPref})`, ``, e.summary,
  ].join("\n")
  const result = await dispatch("enquiry.received", meta, {
    subject: `Enquiry ${e.ref}: ${practiceBySlug(e.practice)?.name}, ${e.urgency}`,
    text, replyTo: e.email,
    attachments: files.map((f, i) => ({ filename: f.name, content: checked.buffers[i].toString("base64") })),
  })
  return Response.json({ ...result, ref: e.ref }, { status: result.ok ? 200 : 502 })
}
