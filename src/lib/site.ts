/** Sample firm. Fictional: Ofcom drama number, example.com email, area only. No regulator details by design. */
export const firm = {
  name: "Ashcombe Law",
  office: "City of London, EC4",
  phoneDisplay: "020 7946 0392",
  phoneHref: "tel:+442079460392",
  email: "enquiries@example.com",
  hours: "Mon–Fri, 9am–5.30pm",
} as const
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ashcombe-law-firm.vercel.app"
export const nav = [
  { href: "/practice-areas", label: "Practice areas" },
  { href: "/fees", label: "Fees" },
  { href: "/team", label: "Team" },
  { href: "/insights", label: "Insights" },
  { href: "/enquiry", label: "Contact" },
] as const
