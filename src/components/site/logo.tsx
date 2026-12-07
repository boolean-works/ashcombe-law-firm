/** Ashcombe mark: a serif A inside a hairline circle. */
export function Mark({ size = 34, light = false }: { size?: number; light?: boolean }) {
  const c = light ? "#F5F1EA" : "#1F3A32"
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="18.5" fill="none" stroke={c} strokeWidth="1" />
      <circle cx="20" cy="20" r="15.5" fill="none" stroke={light ? "#C9A0A4" : "#5A1E25"} strokeWidth="0.75" />
      <path d="M13 28 L20 11 L27 28 M15.6 22.5 H24.4" fill="none" stroke={c} strokeWidth="1.6" strokeLinejoin="miter" />
      <path d="M11.5 28 H15 M25 28 H28.5" stroke={c} strokeWidth="1.2" />
    </svg>
  )
}

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <Mark light={light} />
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[22px] tracking-[-0.01em] ${light ? "text-parchment" : "text-green"}`}>Ashcombe</span>
        <span className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.32em] ${light ? "text-[#C9A0A4]" : "text-oxblood"}`}>Law</span>
      </span>
    </span>
  )
}
