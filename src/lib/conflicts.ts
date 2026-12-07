/**
 * Conflict check against the firm's client and matter register (fictional seed data).
 * Names are normalised (case, punctuation, titles, company suffixes) and matched exactly
 * or on two shared name tokens, which catches "J. Smith Ltd" vs "John Smith Limited" style near-misses.
 */
export type RegisterEntry = { name: string; role: "client" | "opposing party"; matter: string; practice: string }

export const register: RegisterEntry[] = [
  { name: "Harlow Fenwick Ltd", role: "client", matter: "AL-0412", practice: "Employment" },
  { name: "Priya Lindqvist", role: "client", matter: "AL-0398", practice: "Family" },
  { name: "Daniel Okonjo", role: "opposing party", matter: "AL-0398", practice: "Family" },
  { name: "Meridale Property Management", role: "opposing party", matter: "AL-0421", practice: "Property" },
  { name: "Tomasz Brennan", role: "client", matter: "AL-0433", practice: "Wills & probate" },
  { name: "Castellane Logistics Limited", role: "opposing party", matter: "AL-0440", practice: "Employment" },
  { name: "Ingrid Saltmarsh", role: "client", matter: "AL-0447", practice: "Immigration" },
  { name: "Oakhurst Dental Group", role: "client", matter: "AL-0452", practice: "Employment" },
]

const STOP = new Set(["mr", "mrs", "ms", "miss", "dr", "ltd", "limited", "llp", "plc", "inc", "the", "and", "&", "group", "co", "company"])
export function tokens(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((t) => t && !STOP.has(t))
}

export type ConflictHit = { party: string; entry: RegisterEntry; kind: "exact" | "possible" }

export function checkConflicts(parties: string[]): ConflictHit[] {
  const hits: ConflictHit[] = []
  for (const party of parties) {
    const pt = tokens(party)
    if (!pt.length) continue
    for (const entry of register) {
      const et = tokens(entry.name)
      const same = pt.join(" ") === et.join(" ")
      const shared = pt.filter((t) => et.includes(t)).length
      if (same) hits.push({ party, entry, kind: "exact" })
      else if (shared >= 2 || (shared >= 1 && Math.min(pt.length, et.length) === 1 && pt.length + et.length <= 3)) hits.push({ party, entry, kind: "possible" })
    }
  }
  return hits
}
