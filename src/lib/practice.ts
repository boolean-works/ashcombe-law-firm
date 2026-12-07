export type Step = { title: string; detail: string }
export type Timeline = { matter: string; typical: string; note?: string }
export type Practice = {
  slug: string
  name: string
  short: string
  intro: string
  forWho: string
  services: string[]
  expect: Step[]
  timelines: Timeline[]
  feesAnchor?: string
  feeSummary: string
  faqs: [string, string][]
  lead: string // team initials
}

export const practices: Practice[] = [
  {
    slug: "family",
    name: "Family",
    short: "Divorce, finances and arrangements for children, handled with care and a clear plan.",
    intro: "Separation is hard enough without legal uncertainty. We explain your options early, keep costs in proportion to what is at stake, and push for agreement where it is safe to do so.",
    forWho: "Married couples, civil partners and cohabiting couples in England and Wales.",
    services: ["No-fault divorce and dissolution", "Financial settlements and consent orders", "Child arrangements", "Cohabitation disputes", "Prenuptial and postnuptial agreements", "Mediation support"],
    expect: [
      { title: "First conversation", detail: "A free 15-minute call to understand the situation and whether we are the right firm." },
      { title: "Initial meeting", detail: "A fixed-fee meeting where we set out your options, likely outcomes and a cost estimate in writing." },
      { title: "Disclosure", detail: "Both sides share financial information. We review it and flag anything missing." },
      { title: "Negotiation", detail: "Through solicitors, mediation or round-table meetings. Most cases settle at this stage." },
      { title: "Court, if needed", detail: "If agreement is not possible, we guide you through each hearing and prepare you for it." },
      { title: "Final order", detail: "The agreement is made legally binding and we help you put it into effect." },
    ],
    timelines: [
      { matter: "Divorce application to final order", typical: "6–8 months", note: "The law sets minimum waiting periods." },
      { matter: "Financial settlement by agreement", typical: "3–9 months" },
      { matter: "Financial settlement through court", typical: "12–18 months" },
      { matter: "Child arrangements by agreement", typical: "1–4 months" },
    ],
    feesAnchor: "family",
    feeSummary: "Fixed fee for an undefended divorce; hourly rates or staged fixed fees for finances.",
    faqs: [
      ["Do we both need solicitors?", "Not always. One of you can apply, or you can apply jointly. If finances are involved, independent advice for each person protects you both."],
      ["Will I have to go to court?", "Most family matters settle without a contested hearing. We prepare for court only when it is genuinely needed."],
      ["Can we agree things ourselves?", "Yes, and we encourage it where it is safe. We can turn what you agree into a binding order."],
    ],
    lead: "E.H.",
  },
  {
    slug: "employment",
    name: "Employment",
    short: "Clear advice on dismissal, discrimination and settlement agreements, for employees and small employers.",
    intro: "Employment disputes move quickly and time limits are short. We give you a straight view of the merits early, so you can decide whether to negotiate, settle or bring a claim.",
    forWho: "Employees, senior executives and employers with up to 250 staff.",
    services: ["Unfair and wrongful dismissal", "Discrimination and harassment", "Settlement agreements", "Redundancy", "Grievances and disciplinaries", "Contracts and policies for employers"],
    expect: [
      { title: "First conversation", detail: "A free 15-minute call. We note any deadlines straight away." },
      { title: "Merits review", detail: "We read your documents and tell you, in writing, how strong the case is and what it is worth." },
      { title: "Early conciliation", detail: "Before most tribunal claims, ACAS early conciliation must be started. We handle it for you." },
      { title: "Negotiation", detail: "Many cases resolve with a settlement agreement at this stage." },
      { title: "Tribunal claim", detail: "If it doesn't settle, we prepare the claim, documents and witness statements." },
      { title: "Hearing", detail: "We prepare you for the hearing and arrange representation." },
    ],
    timelines: [
      { matter: "Settlement agreement review", typical: "2–5 working days" },
      { matter: "ACAS early conciliation", typical: "Up to 6 weeks" },
      { matter: "Tribunal claim to final hearing", typical: "12–24 months", note: "Depends on tribunal listing times." },
    ],
    feesAnchor: "employment",
    feeSummary: "Fixed fee for settlement agreements; staged fee ranges for tribunal claims.",
    faqs: [
      ["How long do I have to bring a claim?", "For most claims, three months less one day from the dismissal or the act complained of, and early conciliation must start within that time. Contact us as early as possible."],
      ["Will my employer pay for advice on a settlement agreement?", "Often yes. Employers usually make a contribution towards independent legal advice on the agreement."],
      ["Can you act for my business?", "Yes. We advise small and medium employers on dismissals, policies and disputes."],
    ],
    lead: "R.M.",
  },
  {
    slug: "property",
    name: "Property",
    short: "Residential conveyancing and leasehold work, with fixed fees and regular updates.",
    intro: "Buying or selling a home involves many moving parts. We give you a fixed fee at the start, a named lawyer, and an update at every stage so you are never chasing.",
    forWho: "Home buyers, sellers, landlords and leaseholders in England and Wales.",
    services: ["Sales and purchases", "Leasehold flats", "Lease extensions", "Remortgages", "Transfers of equity", "Buy-to-let purchases"],
    expect: [
      { title: "Quote and instruction", detail: "A written fixed-fee quote, then identity checks and our client care letter." },
      { title: "Contract pack", detail: "We obtain or prepare the contract, title documents and property forms." },
      { title: "Searches and enquiries", detail: "Local, water and environmental searches, and questions to the other side." },
      { title: "Report and signing", detail: "We report on the property and mortgage offer, then you sign the contract and transfer." },
      { title: "Exchange", detail: "Contracts are exchanged and the completion date becomes binding." },
      { title: "Completion", detail: "Money moves, keys are released, and we register the change at HM Land Registry." },
    ],
    timelines: [
      { matter: "Freehold purchase", typical: "8–12 weeks" },
      { matter: "Leasehold purchase", typical: "10–16 weeks", note: "Depends on the managing agent's response." },
      { matter: "Sale", typical: "8–12 weeks" },
      { matter: "Remortgage", typical: "3–6 weeks" },
    ],
    feesAnchor: "conveyancing",
    feeSummary: "Fixed legal fees by price band, with disbursements listed separately.",
    faqs: [
      ["Why does leasehold take longer?", "We need information from the landlord or managing agent, such as service charge accounts and building insurance, and they set their own timescales."],
      ["What if the purchase falls through?", "Our fee schedule sets out what you pay if a transaction does not proceed."],
      ["Do you act for lenders?", "Yes, we are able to act for most major mortgage lenders on residential purchases."],
    ],
    lead: "S.O.",
  },
  {
    slug: "wills-probate",
    name: "Wills & probate",
    short: "Wills, lasting powers of attorney and estate administration, explained plainly.",
    intro: "Planning ahead is one of the kindest things you can do for your family. When someone dies, we take the administration off your hands and keep the family informed.",
    forWho: "Individuals, couples and executors.",
    services: ["Wills and mirror wills", "Lasting powers of attorney", "Probate applications", "Full estate administration", "Inheritance tax planning", "Deeds of variation"],
    expect: [
      { title: "First conversation", detail: "A free 15-minute call about what you need and the likely fee." },
      { title: "Meeting", detail: "We take instructions in person or by video, and explain options." },
      { title: "Drafting", detail: "We send a draft will or LPA for you to review, in plain English." },
      { title: "Signing", detail: "We supervise signing so the document is valid." },
      { title: "Probate, if needed", detail: "We value the estate, deal with tax and apply for the grant." },
      { title: "Distribution", detail: "We pay debts, prepare estate accounts and distribute to beneficiaries." },
    ],
    timelines: [
      { matter: "Will or mirror wills", typical: "2–4 weeks" },
      { matter: "Lasting power of attorney registration", typical: "8–20 weeks", note: "Set by the Office of the Public Guardian." },
      { matter: "Uncontested probate and administration", typical: "6–12 months" },
    ],
    feesAnchor: "probate",
    feeSummary: "Fixed fees for wills and LPAs; estimate ranges for probate.",
    faqs: [
      ["What happens if there is no will?", "The estate passes under the intestacy rules, which may not reflect your wishes, particularly for unmarried partners."],
      ["Do I need a solicitor for probate?", "Not always. Simple estates can be handled by executors. We can help with only the parts you need."],
      ["Can you store my will?", "Yes. We store original wills free of charge."],
    ],
    lead: "J.K.",
  },
  {
    slug: "immigration",
    name: "Immigration",
    short: "Work, family and settlement applications prepared carefully the first time.",
    intro: "Immigration applications are detailed and unforgiving of mistakes. We check eligibility, build the evidence bundle with you and submit a complete application.",
    forWho: "Individuals, families and employers sponsoring workers.",
    services: ["Skilled Worker visas", "Spouse and partner visas", "Indefinite leave to remain", "British citizenship", "Sponsor licences", "Appeals and administrative review"],
    expect: [
      { title: "First conversation", detail: "A free 15-minute call to check the route and any deadlines." },
      { title: "Eligibility check", detail: "We review your documents and confirm the route in writing." },
      { title: "Evidence", detail: "A tailored checklist; we review each document as you send it." },
      { title: "Application", detail: "We prepare the forms and representations and submit them." },
      { title: "Biometrics", detail: "We guide you through the appointment and what to bring." },
      { title: "Decision", detail: "We track the application and advise on next steps." },
    ],
    timelines: [
      { matter: "Skilled Worker (outside the UK)", typical: "About 3 weeks after biometrics", note: "Published Home Office service standards vary." },
      { matter: "Spouse or partner (inside the UK)", typical: "About 8 weeks" },
      { matter: "Indefinite leave to remain", typical: "About 6 months" },
    ],
    feesAnchor: "immigration",
    feeSummary: "Fixed fees per application; Home Office fees are separate.",
    faqs: [
      ["Do you handle asylum cases?", "No. We refer asylum matters to specialist organisations."],
      ["Are Home Office fees included?", "No. Government fees and the Immigration Health Surcharge are paid separately and set by the Home Office."],
      ["Can you help my business sponsor workers?", "Yes. We apply for sponsor licences and advise on compliance duties."],
    ],
    lead: "A.N.",
  },
]
export const practiceBySlug = (s: string) => practices.find((p) => p.slug === s)
