/** Team shown by initials only: no photos, no full names (sample firm). */
export type Person = { initials: string; role: string; practice: string[]; years: number; focus: string }

export const team: Person[] = [
  { initials: "E.H.", role: "Managing partner", practice: ["family"], years: 22, focus: "Divorce and finances, including cases with business assets and pensions." },
  { initials: "R.M.", role: "Partner", practice: ["employment"], years: 17, focus: "Dismissal, discrimination and settlement agreements for employees and small employers." },
  { initials: "S.O.", role: "Partner", practice: ["property"], years: 15, focus: "Residential sales and purchases, leasehold flats and lease extensions." },
  { initials: "J.K.", role: "Senior associate", practice: ["wills-probate"], years: 11, focus: "Wills, lasting powers of attorney and estate administration." },
  { initials: "A.N.", role: "Senior associate", practice: ["immigration"], years: 9, focus: "Skilled Worker, family and settlement applications." },
  { initials: "T.B.", role: "Associate", practice: ["family", "wills-probate"], years: 5, focus: "Children arrangements, cohabitation and straightforward probate." },
  { initials: "L.D.", role: "Associate", practice: ["property"], years: 4, focus: "Freehold and leasehold conveyancing, remortgages and transfers of equity." },
  { initials: "M.P.", role: "Trainee", practice: ["employment", "immigration"], years: 1, focus: "Supports the employment and immigration teams under supervision." },
]
export const byInitials = (i: string) => team.find((p) => p.initials === i)
