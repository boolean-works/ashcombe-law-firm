import { z } from "zod"
import { practiceBySlug } from "@/lib/practice"
import { consultationSchema, practiceSlugs } from "@/lib/schemas"
import { dispatch } from "@/lib/server/notify"
import { clientIp, limited } from "@/lib/server/rate-limit"

const payload = consultationSchema.extend({
  ref: z.string().regex(/^CON-[A-Z0-9]{6}$/),
  practice: z.enum(practiceSlugs),
  date: z.iso.date(),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  method: z.enum(["phone", "video"]),
})

export async function POST(req: Request) {
  if (limited(`con:${clientIp(req)}`, 8, 60 * 60_000)) return Response.json({ error: "Too many bookings. Please call us." }, { status: 429 })
  let body: unknown
  try { body = await req.json() } catch { return Response.json({ error: "Invalid JSON" }, { status: 400 }) }
  const parsed = payload.safeParse(body)
  if (!parsed.success) return Response.json({ error: parsed.error.issues[0]?.message ?? "Invalid booking" }, { status: 422 })
  const c = parsed.data
  const area = practiceBySlug(c.practice)?.name
  const result = await dispatch("consultation.booked", { ref: c.ref, practice: c.practice, date: c.date, time: c.time, method: c.method, name: c.name, email: c.email, phone: c.phone }, {
    subject: `Free call ${c.ref}: ${area}, ${c.date} ${c.time}`,
    text: [`Free 15-minute ${c.method} call`, `${area} · ${c.date} at ${c.time}`, ``, `Name: ${c.name}`, `Email: ${c.email}`, `Phone: ${c.phone}`, ``, c.summary || "(no summary)"].join("\n"),
    replyTo: c.email,
  })
  return Response.json({ ...result, ref: c.ref }, { status: result.ok ? 200 : 502 })
}
