import { useMemo } from 'react'

import { useLang, type Lang } from '@/i18n/lang'
import { barriers } from './barriers'
import * as contentEn from './content'
import * as contentEs from './es/content'
import { glossary as glossaryEs } from './es/glossary'
import { journeys as journeysEs } from './es/journeys'
import { barrierLabels as barrierLabelsEs, categoryLabels as categoryLabelsEs, languageLabels as languageLabelsEs, resourceText } from './es/resources'
import { topics as topicsEs } from './es/topics'
import { glossary as glossaryEn } from './glossary'
import { journeys as journeysEn } from './journeys'
import { resourceCategories, resources as resourcesEn } from './resources'
import { topics as topicsEn } from './topics'
import type { BarrierId, Resource, ResourceCategory } from './types'

const identity = <T extends string>(v: T) => v

/**
 * All site content in one language. Pages call `useContent()` and never import the
 * English files directly, so switching language switches everything.
 */
export function getContent(lang: Lang) {
  const es = lang === 'es'
  const journeys = es ? journeysEs : journeysEn
  const glossary = es ? glossaryEs : glossaryEn
  const resources: Resource[] = es
    ? resourcesEn.map((r) => ({ ...r, ...resourceText[r.id] }))
    : resourcesEn
  return {
    lang,
    journeys,
    getJourney: (slug: string) => journeys.find((j) => j.slug === slug),
    glossary,
    glossaryById: Object.fromEntries(glossary.map((t) => [t.id, t])),
    topics: es ? topicsEs : topicsEn,
    resources,
    resourceCategories,
    categoryLabel: (c: ResourceCategory) => (es ? categoryLabelsEs[c] : identity(c)),
    languageLabel: (l: string) => (es ? (languageLabelsEs[l] ?? l) : l),
    barrierLabel: (b: BarrierId) => (es ? barrierLabelsEs[b] : barriers[b].label),
    ...(es ? contentEs : contentEn),
  }
}

export type Content = ReturnType<typeof getContent>

export function useContent(): Content {
  const { lang } = useLang()
  return useMemo(() => getContent(lang), [lang])
}
