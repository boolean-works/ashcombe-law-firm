export function Monogram({ initials, size = "md" }: { initials: string; size?: "sm" | "md" | "lg" }) {
  const cls = size === "lg" ? "size-24 text-3xl" : size === "sm" ? "size-10 text-sm" : "size-16 text-xl"
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-full border border-green/40 bg-paper font-serif text-green ${cls}`} aria-hidden="true">
      {initials.replaceAll(".", "")}
    </span>
  )
}
