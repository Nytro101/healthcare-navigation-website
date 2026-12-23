import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-6xl px-5 sm:px-8', className)}>{children}</div>
}

/** Plain section heading: serif title over an optional intro paragraph. */
export function SectionHeading({
  title,
  intro,
  dark = false,
  className,
}: {
  title: ReactNode
  intro?: ReactNode
  dark?: boolean
  className?: string
}) {
  return (
    <div className={cn('mb-10 max-w-2xl', className)}>
      <h2 className={cn('text-3xl leading-tight sm:text-4xl', dark ? 'text-white' : 'text-ink')}>{title}</h2>
      {intro && <p className={cn('mt-4 text-lg', dark ? 'text-white/90' : 'text-muted-foreground')}>{intro}</p>}
    </div>
  )
}

/**
 * A handbook chapter: a double rule across the page, the chapter number in the left
 * margin, the content on the right. On phones the number sits above the title.
 */
export function Chapter({
  no,
  title,
  intro,
  id,
  children,
  className,
}: {
  no: string
  title: ReactNode
  intro?: ReactNode
  id?: string
  children?: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={cn('py-14 sm:py-20', className)} aria-labelledby={id ? `${id}-title` : undefined}>
      <Container>
        <div className="border-t-[3px] border-double border-ink pt-8 lg:grid lg:grid-cols-[9rem_1fr] lg:gap-10">
          <p aria-hidden="true" className="font-serif text-5xl leading-none text-rubric lg:text-6xl">
            {no}
          </p>
          <div className="mt-4 min-w-0 lg:mt-0">
            <h2 id={id ? `${id}-title` : undefined} className="max-w-3xl text-3xl leading-tight text-ink sm:text-[2.6rem]">
              <span className="sr-only">Part {no}: </span>
              {title}
            </h2>
            {intro && <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{intro}</p>}
            {children && <div className="mt-10">{children}</div>}
          </div>
        </div>
      </Container>
    </section>
  )
}

/**
 * Title block at the top of inner pages, set like a handbook chapter opening:
 * a short "where you are" line, a large serif title, then a rule across the page.
 */
export function PageHero({
  crumb,
  title,
  intro,
  children,
}: {
  crumb?: ReactNode
  title: string
  intro?: ReactNode
  /** Kept so older pages can still pass it; the handbook look no longer shows a coloured bar. */
  stripe?: string
  children?: ReactNode
}) {
  return (
    <section className="print:bg-white">
      <Container className="pb-10 pt-12 sm:pb-14 sm:pt-16">
        {crumb && <p className="mb-5 text-base font-bold text-muted-foreground print:text-black">{crumb}</p>}
        <h1 className="max-w-4xl text-[2.5rem] leading-[1.08] text-ink sm:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl print:text-black">{intro}</p>}
        {children}
      </Container>
      <Container>
        <div className="border-b border-ink" />
      </Container>
    </section>
  )
}
