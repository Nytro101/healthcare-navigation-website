import type { ReactNode } from 'react'

import { RevealText } from '@/components/RevealText'
import { cn } from '@/lib/utils'

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-[1440px] px-[clamp(1.25rem,4vw,3.5rem)]', className)}>{children}</div>
}

/** Big serif section title with a thick ink rule under it, and an optional one-line intro beside it. */
export function SectionTitle({
  title,
  intro,
  id,
  className,
  center = false,
}: {
  title: ReactNode
  intro?: ReactNode
  id?: string
  className?: string
  center?: boolean
}) {
  return (
    <div
      className={cn(
        'mb-10 flex flex-col gap-4',
        center ? 'items-center text-center' : 'lg:flex-row lg:items-end lg:justify-between lg:gap-12',
        className,
      )}
    >
      <h2 id={id} className="title-rule text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.05]">
        {title}
      </h2>
      {intro && <p className={cn('max-w-xl text-lg text-muted-foreground', !center && 'lg:pb-2')}>{intro}</p>}
    </div>
  )
}

/** Kept for older call sites: a section title without the side-by-side layout. */
export function SectionHeading({ title, intro, className }: { title: ReactNode; intro?: ReactNode; dark?: boolean; className?: string }) {
  return <SectionTitle title={title} intro={intro} className={className} />
}

/** Top of inner pages: a picture on one side, a short title and one sentence on the other. */
export function PageHero({
  title,
  intro,
  art,
  children,
}: {
  /** Short "where you are" text; kept for older call sites but no longer shown. */
  crumb?: ReactNode
  title: string
  intro?: ReactNode
  art?: ReactNode
  /** Kept for older call sites; ignored. */
  stripe?: string
  children?: ReactNode
}) {
  return (
    <section>
      <div className="mx-2 mb-10 mt-2 rounded-[32px] bg-sage-soft sm:mx-4 sm:rounded-[44px] print:m-0 print:bg-white">
      <Container className="grid grid-cols-1 items-center gap-8 py-12 sm:py-16 lg:min-h-[22rem] lg:grid-cols-[1fr_auto] lg:gap-16">
        <div>
          <h1 className="max-w-3xl text-[clamp(2.6rem,6vw,4.6rem)] leading-[1.02] tracking-[-0.035em]">
            <RevealText text={title} />
          </h1>
          {intro && <p className="mt-5 max-w-2xl text-xl leading-relaxed text-ink">{intro}</p>}
          {children}
        </div>
        {art && <div className="float hidden justify-self-end lg:block print:hidden">{art}</div>}
      </Container>
      </div>
    </section>
  )
}

/** The woven band of crosses and dots that separates big sections. */
export function Lattice({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn('lattice my-6 print:hidden', className)} />
}
