import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { GuideSpot } from '@/components/illustrations'
import { useContent } from '@/data'
import type { Journey } from '@/data/types'
import { useCopy } from '@/i18n/lang'
import { ui } from '@/i18n/ui'
import { cn } from '@/lib/utils'

/** Picture backgrounds, ordered so neighbors differ in both the two- and three-column grids. */
const colors = ['bg-terracotta', 'bg-amber', 'bg-sage', 'bg-sage', 'bg-terracotta', 'bg-amber']

/** A guide as a picture card: illustration, title, one link. The summary is left for the guide page. */
export function GuideCard({ journey, showSummary = false }: { journey: Journey; showSummary?: boolean }) {
  const t = useCopy(ui)
  const { journeys } = useContent()
  const color = colors[Math.max(0, journeys.findIndex((j) => j.slug === journey.slug)) % colors.length]
  return (
    <Link
      to={`/guides/${journey.slug}`}
      className="paper-card group flex h-full flex-row lift overflow-hidden sm:flex-col"
    >
      <span className={cn('grid shrink-0 place-items-center px-3 transition-colors duration-300 group-hover:bg-ink sm:py-8', color)}>
        <GuideSpot slug={journey.slug} className="wiggle size-16 sm:size-28" />
      </span>
      <span className="flex flex-1 flex-col p-5">
        <span className="font-serif text-[1.45rem] leading-snug text-ink">{journey.title}</span>
        {showSummary && <span className="mt-2 text-muted-foreground">{journey.summary}</span>}
        <span className="mt-auto inline-flex items-center gap-1 pt-4 font-semibold text-ink underline decoration-shadow-line underline-offset-4 group-hover:decoration-ink">
          {t.common.readGuide} <ArrowUpRight aria-hidden="true" className="size-4" />
        </span>
      </span>
    </Link>
  )
}
