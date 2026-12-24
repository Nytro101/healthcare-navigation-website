import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { GuideSpot } from '@/components/illustrations'
import type { Journey } from '@/data/types'
import { useCopy } from '@/i18n/lang'
import { ui } from '@/i18n/ui'

/** A guide as a picture card: illustration, title, one link. The summary is left for the guide page. */
export function GuideCard({ journey, showSummary = false }: { journey: Journey; showSummary?: boolean }) {
  const t = useCopy(ui)
  return (
    <Link
      to={`/guides/${journey.slug}`}
      className="paper-card group flex h-full flex-row overflow-hidden transition-transform hover:-translate-y-1 sm:flex-col"
    >
      <span className="grid shrink-0 place-items-center border-r-[1.5px] border-ink bg-background px-3 sm:border-b-[1.5px] sm:border-r-0 sm:py-6">
        <GuideSpot slug={journey.slug} className="size-16 transition-transform group-hover:scale-105 sm:size-24" />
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
