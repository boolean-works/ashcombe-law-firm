/**
 * Sample fee schedules laid out the way SRA price-transparency pages are:
 * price, what's included, what isn't, disbursements, key stages, timescales and who does the work.
 * All figures are sample content for a demonstration firm.
 */
export const VAT = 0.2

export type FeeSection = {
  id: string
  title: string
  practice: string
  basis: string
  priceRows: [string, string][]
  included: string[]
  excluded: string[]
  disbursements: [string, string][]
  stages: string[]
  timescale: string
  who: string[] // initials
}

/** Residential purchase legal fee bands (ex VAT). */
export const conveyancingBands: { upTo: number; fee: number }[] = [
  { upTo: 250_000, fee: 1150 },
  { upTo: 500_000, fee: 1350 },
  { upTo: 1_000_000, fee: 1650 },
  { upTo: 2_000_000, fee: 2150 },
]
export const supplements = { leasehold: 350, newBuild: 300, mortgage: 150, sharedOwnership: 250 } as const

export function conveyancingQuote(input: { price: number; leasehold: boolean; newBuild: boolean; mortgage: boolean; sale: boolean }) {
  const band = conveyancingBands.find((b) => input.price <= b.upTo)
  if (!band) return null
  const lines: { label: string; amount: number; vat: boolean }[] = [{ label: input.sale ? "Legal fee (sale)" : "Legal fee (purchase)", amount: input.sale ? band.fee - 100 : band.fee, vat: true }]
  if (input.leasehold) lines.push({ label: "Leasehold supplement", amount: supplements.leasehold, vat: true })
  if (input.newBuild && !input.sale) lines.push({ label: "New-build supplement", amount: supplements.newBuild, vat: true })
  if (input.mortgage && !input.sale) lines.push({ label: "Acting for your lender", amount: supplements.mortgage, vat: true })
  lines.push({ label: "Electronic money transfer", amount: 40, vat: true })
  if (!input.sale) {
    lines.push({ label: "Search pack (estimate)", amount: 350, vat: false })
    lines.push({ label: "HM Land Registry fee (estimate)", amount: input.price <= 200_000 ? 150 : input.price <= 500_000 ? 295 : 540, vat: false })
  } else {
    lines.push({ label: "Official copies of title", amount: 14, vat: false })
  }
  const feeTotal = lines.filter((l) => l.vat).reduce((s, l) => s + l.amount, 0)
  const vat = Math.round(feeTotal * VAT)
  const disb = lines.filter((l) => !l.vat).reduce((s, l) => s + l.amount, 0)
  return { lines, feeTotal, vat, disb, total: feeTotal + vat + disb }
}

export const feeSections: FeeSection[] = [
  {
    id: "conveyancing", title: "Residential conveyancing", practice: "property",
    basis: "Fixed legal fee by purchase price, plus VAT. Disbursements are listed separately.",
    priceRows: conveyancingBands.map((b, i) => [`${i === 0 ? "Up to" : "Up to"} £${b.upTo.toLocaleString("en-GB")}`, `£${b.fee.toLocaleString("en-GB")} + VAT`]),
    included: ["Reviewing the contract and title", "Raising enquiries and reporting to you", "Ordering and reviewing searches", "Reviewing the mortgage offer", "Exchange and completion", "Stamp Duty return and HM Land Registry registration"],
    excluded: ["Leasehold supplement (£350 + VAT)", "New-build supplement (£300 + VAT)", "Defective title or missing building regulations", "Help to Buy or shared ownership work (quoted separately)", "Disputes with the other side"],
    disbursements: [["Search pack", "about £300–£450"], ["HM Land Registry fee", "set by HM Land Registry, based on price"], ["Stamp Duty Land Tax", "set by HMRC, based on price and your circumstances"], ["Electronic transfer fee", "£40 + VAT per transfer"], ["Leasehold management pack", "set by the managing agent, often £200–£500"]],
    stages: ["Take instructions and give initial advice", "Check finances are in place", "Receive and review contract documents", "Order searches and raise enquiries", "Report to you and arrange signing", "Exchange, complete and register"],
    timescale: "Freehold purchases typically take 8–12 weeks; leasehold 10–16 weeks.",
    who: ["S.O.", "L.D."],
  },
  {
    id: "probate", title: "Probate (uncontested estates)", practice: "wills-probate",
    basis: "Hourly rates of £250–£350 + VAT. Most estates cost £2,500–£6,000 + VAT in total.",
    priceRows: [["Grant only (we apply, you administer)", "£950 + VAT fixed"], ["Full administration, simple estate", "£2,500–£4,000 + VAT"], ["Full administration, more assets or a property", "£4,000–£6,000 + VAT"]],
    included: ["Identifying beneficiaries", "Valuing assets and liabilities", "Inheritance tax forms (where no tax is payable)", "Applying for the grant of probate", "Collecting and distributing assets", "Estate accounts"],
    excluded: ["Disputes over the will or estate", "Estates with inheritance tax to pay (quoted separately)", "Selling a property (separate conveyancing fee)", "Foreign assets or trusts"],
    disbursements: [["Probate application fee", "set by HM Courts & Tribunals Service"], ["Bankruptcy searches", "about £2 per beneficiary"], ["Notices in The Gazette and a local paper", "about £100–£250"], ["Copies of the grant", "a small fee per copy"]],
    stages: ["Initial meeting and estate overview", "Gather information and valuations", "Prepare tax forms and apply for the grant", "Collect assets and pay debts", "Prepare estate accounts", "Distribute to beneficiaries"],
    timescale: "Usually 6–12 months, depending on the estate and processing times for the grant.",
    who: ["J.K.", "T.B."],
  },
  {
    id: "employment", title: "Employment tribunal claims (unfair or wrongful dismissal)", practice: "employment",
    basis: "Staged estimates based on complexity, plus VAT. We confirm which band applies after the merits review.",
    priceRows: [["Simple case", "£4,000–£8,000 + VAT"], ["Medium complexity", "£8,000–£15,000 + VAT"], ["High complexity", "£15,000–£30,000 + VAT"], ["Settlement agreement review", "£450 + VAT fixed (often paid by the employer)"]],
    included: ["Taking instructions and reviewing documents", "Merits and value assessment", "ACAS early conciliation", "Preparing or responding to the claim", "Disclosure, bundles and witness statements", "Preparing for the final hearing"],
    excluded: ["Barrister's fees for the hearing (quoted separately)", "Appeals", "Discrimination claims (quoted separately)", "Costs ordered against you by the tribunal"],
    disbursements: [["Barrister's fee for a one-day hearing", "about £1,500–£3,000 + VAT"], ["Barrister's fee for a two-day hearing", "about £2,500–£5,000 + VAT"], ["Tribunal fees", "check the current position with us"]],
    stages: ["Initial advice and merits review", "Early conciliation and settlement discussions", "Claim or response", "Case management and disclosure", "Witness statements and bundle", "Final hearing"],
    timescale: "Most claims take 12–24 months to reach a final hearing; many settle earlier.",
    who: ["R.M.", "M.P."],
  },
  {
    id: "immigration", title: "Immigration (excluding asylum)", practice: "immigration",
    basis: "Fixed fee per application, plus VAT. Home Office fees are separate.",
    priceRows: [["Skilled Worker visa", "£1,500 + VAT"], ["Spouse or partner visa", "£1,800 + VAT"], ["Indefinite leave to remain", "£1,400 + VAT"], ["British citizenship", "£1,200 + VAT"]],
    included: ["Eligibility assessment", "Tailored document checklist", "Reviewing evidence", "Completing the online application", "Covering letter and representations", "Biometrics guidance"],
    excluded: ["Home Office application fees", "Immigration Health Surcharge", "Priority service fees", "Appeals or judicial review", "Translations"],
    disbursements: [["Home Office application fee", "set by the Home Office"], ["Immigration Health Surcharge", "set by the Home Office, per year of leave"], ["Certified translations", "about £30–£60 per page"]],
    stages: ["Initial consultation", "Eligibility confirmed in writing", "Evidence gathering", "Application submitted", "Biometrics appointment", "Decision and next steps"],
    timescale: "Depends on the route and Home Office service standards, typically 3 weeks to 6 months.",
    who: ["A.N.", "M.P."],
  },
  {
    id: "family", title: "Family and private client fixed fees", practice: "family",
    basis: "Fixed fees where the work is predictable; hourly rates of £220–£380 + VAT otherwise.",
    priceRows: [["Undefended divorce (applicant)", "£950 + VAT"], ["Consent order (agreed finances)", "£1,200 + VAT"], ["Single will", "£300 + VAT"], ["Mirror wills (couple)", "£450 + VAT"], ["Lasting power of attorney", "£500 + VAT per person"]],
    included: ["Taking instructions", "Preparing and checking documents", "Explaining the process and next steps", "Filing or registering documents"],
    excluded: ["Defended or contested proceedings", "Complex finances or business assets", "Court hearings"],
    disbursements: [["Court fee for divorce", "set by HM Courts & Tribunals Service"], ["Court fee for a consent order", "set by HM Courts & Tribunals Service"], ["LPA registration fee", "set by the Office of the Public Guardian"]],
    stages: ["Initial meeting", "Drafting", "Your review", "Signing or filing", "Completion"],
    timescale: "Wills 2–4 weeks; divorce 6–8 months, due to statutory waiting periods.",
    who: ["E.H.", "T.B.", "J.K."],
  },
]
