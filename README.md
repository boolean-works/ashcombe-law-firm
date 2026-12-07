# Ashcombe Law

**A website for small law firms in the UK and US: practice areas with what to expect and typical timelines, a fees page laid out for price transparency, free 15-minute call booking, a secure enquiry form with conflict-check fields and document upload, and an admin triage board that flags conflicts automatically.**

**Live:** https://ashcombe-law-firm.vercel.app · **Fees:** [/fees](https://ashcombe-law-firm.vercel.app/fees) · **Admin:** [/admin](https://ashcombe-law-firm.vercel.app/admin)

![Ashcombe Law: law firm website](screenshots/cover.png)

## What it does

- **Practice areas:** family, employment, property, wills and probate, and immigration. Each page covers:
  - the services handled;
  - a six-step "what to expect" timeline;
  - a table of typical timescales;
  - a fee summary that links to the fees page;
  - FAQs (Headless UI Disclosure);
  - further reading.
- **Fees, laid out the way SRA price-transparency pages are:** each service shows the price, what's included and what isn't, disbursements, key stages, timescales and who does the work. It also has a live **conveyancing quote**: the price band fee, leasehold, new-build and mortgage supplements, VAT and estimated disbursements.
- **Book a free 15-minute call:** choose the practice area, day, time, and phone or video. The details form uses react-hook-form with zod. The confirmation downloads an `.ics` invite.
- **Secure enquiry form (signature):**
  - fields: about you, the matter (Headless UI Listbox and urgency choice, with a deadline field when it's urgent) and a summary with a character counter;
  - **conflict-check parties:** add or remove other people and organisations, plus the other side's solicitor;
  - **document upload:** drag and drop, PDF/JPG/PNG/DOCX, 3 files and 4 MB maximum;
  - two consents;
  - protections: a honeypot, rate limiting, and server-side checks on file type, size and **magic bytes**.
- **Admin triage:**
  - every enquiry is matched against the client and matter register;
  - names are normalised for case, titles and company suffixes, so "Castellane Logistics Ltd" matches "Castellane Logistics Limited";
  - possible conflicts are flagged in the list and explained in the detail panel;
  - set the status, assign a lawyer and add notes;
  - booked free calls appear in their own tab.
- **Insights:** four plain-English articles written in MDX, styled with `@tailwindcss/typography`.
- **Team by initials only**, with monograms instead of photos.
- **Honest sample firm:**
  - no SRA number, regulator badges or accreditation logos;
  - a Google reviews widget in its not-connected state;
  - the footer reads "Sample firm. Nothing on this site is legal advice.";
  - every page is noindex.

## Screens

| | |
|---|---|
| ![Home](screenshots/desktop-home.png) | ![Practice area](screenshots/desktop-practice.png) |
| ![Fees: conveyancing](screenshots/desktop-fees-conveyancing.png) | ![Conveyancing quote](screenshots/desktop-fees-quote.png) |
| ![Free call booking](screenshots/desktop-consultation.png) | ![Admin triage with conflict check](screenshots/desktop-admin-conflict.png) |

| Mobile: enquiry | Mobile: conflict-check parties | Mobile: documents | Mobile: sent |
|---|---|---|---|
| ![Enquiry form](screenshots/mobile-enquiry.png) | ![Conflict check](screenshots/mobile-enquiry-conflict.png) | ![Documents](screenshots/mobile-enquiry-documents.png) | ![Sent](screenshots/mobile-enquiry-sent.png) |

Walkthrough video (mobile): [`screenshots/walkthrough.webm`](screenshots/walkthrough.webm) · [MP4](screenshots/walkthrough.mp4)

## Stack

- **Framework:** Next.js 16 (App Router, Cache Components, `proxy.ts`), React 19, TypeScript (strict)
- **UI:** Headless UI v2 (Dialog, Disclosure, Listbox, RadioGroup, Switch, Checkbox, Tabs) on custom Tailwind CSS v4
- **Content:** `@tailwindcss/typography` for prose; MDX articles via `@next/mdx`
- **Type:** Source Serif 4 and Inter via `next/font`
- **Forms:** react-hook-form + `@hookform/resolvers` + zod (one schema shared by the forms and API routes)
- **Adapters:** Resend (email with attachments) and a case-management webhook
- **Testing and hosting:** Playwright, ESLint, Vercel

## Architecture

Content is typed data: practice areas, fee schedules, team and the article index. Articles are MDX files loaded by dynamic import and prerendered with `generateStaticParams`. `proxy.ts` returns a real 404 for unknown slugs.

The enquiry form posts `multipart/form-data` to `/api/enquiries`. That route:
- rate-limits by IP;
- drops honeypot hits;
- validates fields with the same zod schema the form uses;
- checks each file's declared type against its leading bytes;
- runs whichever adapters have keys: Resend gets the email with attachments; the webhook gets metadata only, never file contents.

Enquiries and bookings also save in the browser, so the admin works with no backend. The conflict check (`src/lib/conflicts.ts`) is a pure function over a register, so swapping in a real client database is a one-function change.

```mermaid
flowchart LR
  V[Visitor] --> PA[Practice areas · timelines · FAQs]
  V --> F[Fees · SRA-style sections<br/>+ conveyancing quote]
  V --> I[Insights · MDX]
  V --> C[Free call booking<br/>RHF + zod] --> API2[/api/consultations/]
  V --> E[Secure enquiry<br/>parties · files · consent · honeypot] -->|multipart| API1[/api/enquiries<br/>rate limit · zod · magic bytes/]
  API1 & API2 -->|RESEND_*| M[Firm inbox<br/>+ attachments]
  API1 & API2 -->|CASE_WEBHOOK_URL| W[Case management / Zapier / n8n]
  API1 & API2 -->|no keys| D[Demo mode]
  E & C --> S[(Browser store)] --> A[/admin triage/]
  A --> CC[Conflict check<br/>vs client & matter register]
```

## Run it

```bash
pnpm install
pnpm dev                       # http://localhost:3000
pnpm lint && pnpm typecheck && pnpm build
pnpm start --port 3600 &
pnpm test:e2e                  # Playwright, against :3600
BASE_URL=https://ashcombe-law-firm.vercel.app pnpm test:e2e
BASE_URL=https://ashcombe-law-firm.vercel.app pnpm shots
```

## Environment variables

Nothing is required. See `.env.example`.

| Variable | Turns on |
|---|---|
| `RESEND_API_KEY`, `RESEND_FROM`, `FIRM_EMAIL` | Emails each enquiry (with attachments) and free-call booking to the firm |
| `CASE_WEBHOOK_URL`, `CASE_WEBHOOK_SECRET` | POSTs enquiry and booking metadata (no file contents) to a case-management system, Zapier or n8n |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata |

Uploads are capped at 4 MB in total, because Vercel functions accept request bodies of about 4.5 MB. Larger documents need a direct-to-storage upload (S3 or Supabase signed URLs), which would replace the multipart field.

## Lighthouse

Mobile, measured on the live site with Lighthouse 13.7.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| `/` home | 100 | 100 | 100 | 100 | 1.0 s | 0 |
| `/practice-areas/employment` | 100 | 100 | 100 | 100 | 0.9 s | 0 |
| `/fees` | 100 | 100 | 100 | 100 | 1.2 s | 0 |
| `/consultation` | 100 | 100 | 100 | 100 | 1.1 s | 0 |
| `/enquiry` | 100 | 100 | 100 | 100 | 1.0 s | 0 |
| `/insights/unfair-dismissal-time-limits` | 100 | 100 | 100 | 100 | 1.0 s | 0 |
| `/admin` | 100 | 100 | 100 | 100 | 1.1 s | 0 |

Measured 7 December 2026.

SEO note: Ashcombe Law is a sample business, so every page is `noindex` for all search engines and can never rank as a real firm. Only the Internet Archive's crawler is allowed, which is why Lighthouse's crawlability check passes.

## Image credits

No photographs are used. The mark, monograms and line work are original SVG and CSS. Fonts are Source Serif 4 and Inter (SIL Open Font License) via Google Fonts.

Ashcombe Law, its team, fees, enquiries and contact details are sample content. Nothing on this site is legal advice.

---

Built by Boolean Works — [booleanworks.com](https://booleanworks.com) — available for projects like this.
