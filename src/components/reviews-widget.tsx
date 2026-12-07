/** Google reviews in its honest not-connected state: no quotes or stars until a real profile is linked. */
export function ReviewsWidget() {
  return (
    <div className="border border-dashed border-line-2 bg-paper p-6 md:p-8" data-testid="reviews-widget">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-serif text-xl">Google reviews</p>
        <span className="inline-flex items-center gap-2 bg-parchment-2 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          <span className="size-1.5 rounded-full bg-muted" aria-hidden="true" /> Not connected
        </span>
      </div>
      <p className="mt-3 max-w-prose text-ink-2">Reviews appear here once the firm connects its Google Business Profile, each linking to the original. We don&rsquo;t show quotes or ratings we can&rsquo;t link to.</p>
    </div>
  )
}
