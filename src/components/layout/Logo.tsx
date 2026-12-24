import { Link } from 'react-router-dom'

import { cn } from '@/lib/utils'

/** Wordmark: "CarePath" in Fraunces with a small sprig, in the Health Decoded family style. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn('flex items-center gap-1.5 rounded-md', className)} aria-label="CarePath">
      <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8 shrink-0">
        <path d="M16 29 C16 20 15 13 11 6" stroke="#6f947a" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M15 18 C9 18 6 14 6 10 C11 10 15 13 15 18 Z" fill="#6f947a" />
        <path d="M16 13 C20 12 24 8 24 4 C19 4 16 8 16 13 Z" fill="#b96c55" />
        <circle cx="21" cy="21" r="3.2" fill="#d9a25f" />
      </svg>
      <span className="font-serif text-[1.6rem] font-medium leading-none tracking-[-0.03em] text-ink">CarePath</span>
    </Link>
  )
}
