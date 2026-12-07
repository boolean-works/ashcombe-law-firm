import Link from "next/link"

export default function NotFound() {
  return (
    <div className="al-container py-24 md:py-36">
      <p className="al-kicker">404</p>
      <h1 className="mt-5 text-5xl md:text-7xl">Page not found.</h1>
      <p className="mt-5 text-lg text-ink-2">The page may have moved. Our practice areas and fees are a good place to start.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link href="/practice-areas" className="al-btn al-btn-primary">Practice areas</Link><Link href="/fees" className="al-btn al-btn-line">Fees</Link></div>
    </div>
  )
}
