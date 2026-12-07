import type { MDXComponents } from "mdx/types"
import Link from "next/link"

function Note({ children }: { children: React.ReactNode }) {
  return <aside className="not-prose my-8 border-l-2 border-oxblood bg-paper px-5 py-4 text-[15px] leading-relaxed text-ink-2">{children}</aside>
}

const components: MDXComponents = {
  a: ({ href = "", children }) => (href.startsWith("/") ? <Link href={href}>{children}</Link> : <a href={href}>{children}</a>),
  Note,
}

export function useMDXComponents(): MDXComponents {
  return components
}
