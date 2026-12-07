export function PageHead({ kicker, title, intro, children }: { kicker: string; title: React.ReactNode; intro?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="al-container pt-14 pb-10 md:pt-24 md:pb-14">
      <p className="al-kicker">{kicker}</p>
      <h1 className="mt-5 max-w-4xl text-[40px] leading-[1.08] md:text-[64px]">{title}</h1>
      {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2 md:text-xl">{intro}</p>}
      {children}
    </header>
  )
}
