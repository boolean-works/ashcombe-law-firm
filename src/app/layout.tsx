import type { Metadata, Viewport } from "next"
import { Inter, Source_Serif_4 } from "next/font/google"
import { SiteFooter } from "@/components/site/footer"
import { SiteHeader } from "@/components/site/header"
import { siteUrl } from "@/lib/site"
import "./globals.css"

const serif = Source_Serif_4({ variable: "--font-source-serif", subsets: ["latin"], axes: ["opsz"], style: ["normal", "italic"], display: "swap" })
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" })

const title = "Ashcombe Law · Solicitors for family, employment, property, wills and immigration"
const description = "Clear advice with fees published up front. Book a free 15-minute call or send a secure enquiry."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s · Ashcombe Law" },
  description,
  applicationName: "Ashcombe Law",
  // Sample business: noindex for every search engine so it never ranks as a real firm.
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  other: { "archive.org_bot": "index, follow" },
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "Ashcombe Law", title, description, locale: "en_GB", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Ashcombe Law website" }] },
  icons: { icon: "/icon.svg" },
}

export const viewport: Viewport = { themeColor: "#F5F1EA" }

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${serif.variable} ${inter.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-green focus:px-4 focus:py-3 focus:text-parchment">Skip to content</a>
        <SiteHeader />
        <main id="main" className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
