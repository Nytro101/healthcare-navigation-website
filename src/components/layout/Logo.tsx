import { Link } from 'react-router-dom'

import { cn } from '@/lib/utils'

/** Wordmark: a dotted path ending in a map pin, then "CarePath". */
export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn('flex items-center gap-2 rounded-md text-ink', className)} aria-label="CarePath">
      <svg aria-hidden="true" viewBox="0 0 36 36" className="size-9 shrink-0">
        <rect width="36" height="36" rx="11" fill="#12343b" stroke="#ffffff" strokeOpacity="0.25" />
        <path d="M8 28 C12 28 13 22 18 22" stroke="#7fd1c7" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="0.5 4.5" fill="none" />
        <path d="M24 25 C24 25 30 18.5 30 14 A6 6 0 0 0 18 14 C18 18.5 24 25 24 25 Z" fill="#f2b134" />
        <circle cx="24" cy="14" r="2.2" fill="#12343b" />
      </svg>
      <span className="font-display text-[1.5rem] font-bold leading-none tracking-[-0.04em]">CarePath</span>
    </Link>
  )
}
