/** Article index. Bodies live in src/content/insights/<slug>.mdx. */
export type Insight = { slug: string; title: string; description: string; date: string; practice: string; author: string; minutes: number }

export const insights: Insight[] = [
  { slug: "unfair-dismissal-time-limits", title: "Unfair dismissal: the time limits that matter", description: "Most employment claims must be started within three months less one day. Here is how the clock works and what stops it.", date: "2026-11-24", practice: "employment", author: "R.M.", minutes: 5 },
  { slug: "first-family-law-meeting", title: "What to expect from a first family law meeting", description: "What we will ask, what to bring and what you should leave with, so the first meeting is worth your time.", date: "2026-11-10", practice: "family", author: "E.H.", minutes: 4 },
  { slug: "leasehold-questions-before-exchange", title: "Buying a leasehold flat: questions to ask before exchange", description: "Lease length, service charges and major works. The answers that change the price or the decision.", date: "2026-10-28", practice: "property", author: "S.O.", minutes: 6 },
  { slug: "dying-without-a-will", title: "What happens if you die without a will", description: "The intestacy rules decide who inherits, and unmarried partners are not on the list. A plain guide.", date: "2026-10-14", practice: "wills-probate", author: "J.K.", minutes: 4 },
]
export const insightBySlug = (s: string) => insights.find((i) => i.slug === s)
