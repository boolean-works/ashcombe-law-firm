import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Monogram } from "@/components/monogram"
import { insightBySlug, insights } from "@/lib/insights"
import { practiceBySlug } from "@/lib/practice"
import { byInitials } from "@/lib/team"

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }))
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const a = insightBySlug((await params).slug)
  return a ? { title: a.title, description: a.description, alternates: { canonical: `/insights/${a.slug}` } } : {}
}

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })

export default async function Article({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params
  const a = insightBySlug(slug)
  if (!a) notFound()
  const { default: Body } = await import(`@/content/insights/${slug}.mdx`)
  const author = byInitials(a.author)!
  const practice = practiceBySlug(a.practice)!
  return (
    <article className="al-container pt-10 md:pt-20">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/insights" className="al-link inline-flex min-h-11 items-center">Insights</Link> <span aria-hidden="true">/</span> <Link href={`/practice-areas/${practice.slug}`} className="al-link inline-flex min-h-11 items-center">{practice.name}</Link>
      </nav>
      <header className="mx-auto mt-6 max-w-3xl">
        <h1 className="text-[38px] leading-[1.08] md:text-[60px]">{a.title}</h1>
        <p className="mt-5 text-xl leading-relaxed text-ink-2">{a.description}</p>
        <div className="mt-8 flex items-center gap-4 border-y border-line py-4">
          <Monogram initials={author.initials} size="sm" />
          <p className="text-sm text-muted"><span className="font-semibold text-ink">{author.initials}</span>, {author.role} · <time dateTime={a.date}>{dateFmt.format(new Date(a.date))}</time> · {a.minutes} min read</p>
        </div>
      </header>
      <div className="prose prose-lg mx-auto mt-10 max-w-3xl prose-headings:font-serif prose-headings:font-medium prose-a:text-green prose-a:underline-offset-4 prose-strong:text-ink prose-li:marker:text-oxblood" data-testid="article-body">
        <Body />
      </div>
      <aside className="mx-auto mt-14 max-w-3xl border border-line bg-paper p-6 md:p-8">
        <p className="font-serif text-xl">This is general information, not legal advice.</p>
        <p className="mt-2 text-ink-2">For advice on your situation, book a free 15-minute call with the {practice.name.toLowerCase()} team.</p>
        <Link href={`/consultation?area=${practice.slug}`} className="al-btn al-btn-primary mt-5">Book a free call</Link>
      </aside>
    </article>
  )
}
