import { NextResponse, type NextRequest } from "next/server"
import { insights } from "@/lib/insights"
import { practices } from "@/lib/practice"

const known = { "practice-areas": new Set(practices.map((p) => p.slug)), insights: new Set(insights.map((i) => i.slug)) }

/** Unknown practice-area or article slugs get a real 404 status instead of a streamed 200 shell. */
export function proxy(req: NextRequest) {
  const m = req.nextUrl.pathname.match(/^\/(practice-areas|insights)\/([^/]+)\/?$/)
  if (m && !known[m[1] as keyof typeof known].has(m[2])) return NextResponse.rewrite(new URL("/__not-found", req.url))
  return NextResponse.next()
}

export const config = { matcher: ["/practice-areas/:path*", "/insights/:path*"] }
