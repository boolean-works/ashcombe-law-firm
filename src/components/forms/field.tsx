import type { FieldError } from "react-hook-form"

export function Err({ id, error }: { id: string; error?: FieldError | { message?: string } }) {
  return error?.message ? <p id={id} className="al-error" role="alert">{error.message}</p> : null
}

export function Fieldset({ n, title, hint, children }: { n: string; title: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-ink pt-6">
      <legend className="sr-only">{title}</legend>
      <div className="grid gap-6 md:grid-cols-[220px_1fr] md:gap-12">
        <div aria-hidden="true">
          <p className="al-num font-serif text-oxblood">{n}</p>
          <p className="mt-2 font-serif text-2xl">{title}</p>
          {hint && <p className="mt-2 text-sm text-muted">{hint}</p>}
        </div>
        <div className="min-w-0 space-y-5">{children}</div>
      </div>
    </fieldset>
  )
}
