import { Link } from 'react-router-dom'

import { cn } from '@/lib/utils'

/** Wordmark: the name set in the serif, with a small rubric mark like a handbook's section sign. */
export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link to="/" className="flex items-baseline gap-2 rounded-sm" aria-label="CarePath home">
      <span aria-hidden="true" className={cn('font-serif text-2xl font-semibold', dark ? 'text-signal' : 'text-rubric')}>
        ¶
      </span>
      <span className={cn('font-serif text-2xl font-semibold tracking-tight', dark ? 'text-white' : 'text-ink')}>CarePath</span>
    </Link>
  )
}
