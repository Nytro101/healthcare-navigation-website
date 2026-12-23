import { Link } from 'react-router-dom'

import { barriers } from '@/data/barriers'
import { journeys } from '@/data/journeys'
import { defaultRoute, routes } from '@/data/routes'
import type { Journey } from '@/data/types'

/**
 * One guide as a line in a table of contents: guide number, title and summary,
 * and the problem it covers. The number is set in the guide's own colour.
 */
export function JourneyCard({ journey }: { journey: Journey }) {
  const route = routes[journey.slug] ?? defaultRoute
  const no = journeys.findIndex((j) => j.slug === journey.slug) + 1
  return (
    <Link
      to={`/guides/${journey.slug}`}
      className="group grid h-full grid-cols-[2.75rem_1fr] gap-x-4 border-t border-ink py-6 pr-2 hover:bg-signage/50 focus-visible:bg-signage/50 sm:grid-cols-[3.5rem_1fr]"
    >
      <span aria-hidden="true" className="font-serif text-4xl leading-none sm:text-5xl" style={{ color: route.color }}>
        {no}
      </span>
      <span className="min-w-0">
        <span className="block font-serif text-2xl font-semibold leading-snug text-ink decoration-1 underline-offset-4 group-hover:underline">
          {journey.title}
        </span>
        <span className="mt-2 block text-muted-foreground">{journey.summary}</span>
        <span className="mt-3 block text-base font-bold" style={{ color: route.color }}>
          Covers: {barriers[journey.barrier].label.toLowerCase()}
        </span>
      </span>
    </Link>
  )
}
