import type { ReactNode } from 'react'
import { Check, X } from 'lucide-react'

import { cn } from '@/lib/utils'

type Tone = 'sage' | 'amber' | 'terracotta' | 'plain'

const toneBg: Record<Tone, string> = {
  sage: 'bg-sage-soft',
  amber: 'bg-amber-soft',
  terracotta: 'bg-terracotta-soft',
  plain: 'bg-card border-[1.5px] border-border',
}

/** A soft tinted panel with a title, used for short lists. */
export function TintCard({ tone = 'plain', title, icon, children, className }: { tone?: Tone; title: ReactNode; icon?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn('rounded-[24px] p-6 sm:p-7', toneBg[tone], className)}>
      <h2 className="flex items-center gap-3 text-[1.6rem] leading-tight">
        {icon && (
          <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-card">
            {icon}
          </span>
        )}
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}

/** A list where each line starts with a round tick (or a cross for "never" lists). */
export function TickList({ items, mark = 'tick' }: { items: string[]; mark?: 'tick' | 'cross' | 'dot' }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          {mark === 'dot' ? (
            <span aria-hidden="true" className="mt-2.5 size-2.5 shrink-0 rounded-full bg-ink" />
          ) : (
            <span
              aria-hidden="true"
              className={cn('mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-card', mark === 'tick' ? 'bg-sage' : 'bg-alert')}
            >
              {mark === 'tick' ? <Check className="size-4" /> : <X className="size-4" />}
            </span>
          )}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

/** Steps over time as a row of cards on a dotted line; stacks on phones. */
export function Timeline({ steps, caption }: { steps: { when: string; title: string; body?: string }[]; caption: string }) {
  return (
    <ol aria-label={caption} className="relative grid gap-5 md:grid-cols-5">
      <span aria-hidden="true" className="absolute left-[10%] right-[10%] top-[1.35rem] hidden border-t-2 border-dashed border-shadow-line md:block" />
      {steps.map((s) => (
        <li key={s.title} className="relative flex flex-col md:items-center md:text-center">
          <span className="relative z-10 inline-flex self-start rounded-full bg-ink px-4 py-2 font-semibold text-card md:self-auto">{s.when}</span>
          <h3 className="mt-3 text-[1.3rem] leading-snug">{s.title}</h3>
          {s.body && <p className="mt-1 text-[0.98rem] text-muted-foreground">{s.body}</p>}
        </li>
      ))}
    </ol>
  )
}

/** A short feature tile: picture on top, title, one line. */
export function FeatureTile({ art, title, line }: { art: ReactNode; title: string; line: string }) {
  return (
    <div className="paper-card lift group flex h-full flex-col items-center p-6 text-center">
      <span className="wiggle">{art}</span>
      <h3 className="mt-4 text-[1.4rem] leading-snug">{title}</h3>
      <p className="mt-1 text-muted-foreground">{line}</p>
    </div>
  )
}
