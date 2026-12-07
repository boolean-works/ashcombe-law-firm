/** Free 15-minute calls: weekdays only, 9:30–16:30, bookable from tomorrow. */
export type Day = { iso: string; weekday: string; day: number; month: string }
const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const MO = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

export function nextWeekdays(todayIso: string, count = 10): Day[] {
  const [y, m, d] = todayIso.split("-").map(Number)
  const out: Day[] = []
  for (let i = 1; out.length < count && i < 30; i++) {
    const dt = new Date(Date.UTC(y, m - 1, d + i))
    const wd = dt.getUTCDay()
    if (wd === 0 || wd === 6) continue
    out.push({ iso: dt.toISOString().slice(0, 10), weekday: WD[wd], day: dt.getUTCDate(), month: MO[dt.getUTCMonth()] })
  }
  return out
}
export const TIMES = ["09:30", "09:45", "10:00", "10:15", "11:00", "11:15", "11:30", "12:00", "14:00", "14:15", "14:30", "15:00", "15:15", "16:00", "16:15", "16:30"]

export function isTaken(practice: string, date: string, time: string) {
  let h = 2166136261
  for (const c of `${practice}|${date}|${time}`) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return (h >>> 0) % 10 < 4
}
export const longDate = (iso: string) => new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`))

export function ics(c: { ref: string; date: string; time: string; method: string; practice: string }) {
  const [h, m] = c.time.split(":").map(Number)
  const end = h * 60 + m + 15
  const d = c.date.replaceAll("-", "")
  const pad = (n: number) => String(n).padStart(2, "0")
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Ashcombe Law//Consultations//EN", "BEGIN:VEVENT", `UID:${c.ref}@ashcombe.example.com`,
    `DTSTAMP:${d}T${pad(h)}${pad(m)}00`, `DTSTART;TZID=Europe/London:${d}T${pad(h)}${pad(m)}00`, `DTEND;TZID=Europe/London:${d}T${pad(Math.floor(end / 60))}${pad(end % 60)}00`,
    `SUMMARY:Free 15-minute call with Ashcombe Law (${c.practice})`, `DESCRIPTION:${c.method === "video" ? "A video link will be emailed before the call." : "We will call you on the number you gave."} Ref ${c.ref}`,
    "END:VEVENT", "END:VCALENDAR"].join("\r\n")
}
