import "server-only"

/**
 * Integration adapters, each off until its env vars are set (the site runs in demo mode without them).
 *  - RESEND_API_KEY + RESEND_FROM + FIRM_EMAIL: email enquiries (with attachments) and bookings to the firm
 *  - CASE_WEBHOOK_URL (+ CASE_WEBHOOK_SECRET): POST metadata (never file contents) to a case-management system, Zapier or n8n
 */
type Attachment = { filename: string; content: string }

export async function sendEmail(to: string[], subject: string, text: string, opts: { replyTo?: string; attachments?: Attachment[] } = {}): Promise<boolean | null> {
  const { RESEND_API_KEY, RESEND_FROM } = process.env
  if (!RESEND_API_KEY || !RESEND_FROM) return null
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: RESEND_FROM, to, subject, text, ...(opts.replyTo ? { reply_to: opts.replyTo } : {}), ...(opts.attachments?.length ? { attachments: opts.attachments } : {}) }),
  })
  return res.ok
}

export async function postWebhook(event: string, data: unknown): Promise<boolean | null> {
  const { CASE_WEBHOOK_URL, CASE_WEBHOOK_SECRET } = process.env
  if (!CASE_WEBHOOK_URL) return null
  const res = await fetch(CASE_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(CASE_WEBHOOK_SECRET ? { Authorization: `Bearer ${CASE_WEBHOOK_SECRET}` } : {}) },
    body: JSON.stringify({ event, data, source: "ashcombe-site" }),
  })
  return res.ok
}

export async function dispatch(event: string, data: unknown, email?: { subject: string; text: string; replyTo: string; attachments?: Attachment[] }) {
  const results: (boolean | null)[] = [await postWebhook(event, data)]
  const to = process.env.FIRM_EMAIL
  if (email && to) results.push(await sendEmail([to], email.subject, email.text, email))
  const attempted = results.filter((r) => r !== null)
  if (!attempted.length) return { ok: true, mode: "demo" as const }
  return { ok: attempted.every(Boolean), mode: "live" as const }
}
