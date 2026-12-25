import { useEffect, useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'

import { GuideCard } from '@/components/GuideCard'
import { SpotInterpreter, SpotReferral } from '@/components/illustrations'
import { Reveal } from '@/components/Reveal'
import { Container, Lattice, PageHero, SectionTitle } from '@/components/section'
import { Input } from '@/components/ui/input'
import { useContent } from '@/data'
import { useCopy, type Localized } from '@/i18n/lang'
import { cn } from '@/lib/utils'

const copy: Localized<{ title: string; intro: string; words: string; wordsIntro: string; find: string; none: string }> = {
  en: {
    title: 'Guides',
    intro: 'Pick your situation. You can print or share any guide.',
    words: 'Healthcare words',
    wordsIntro: 'Plain meanings for words you hear at the clinic.',
    find: 'Find a word',
    none: 'No word matches that. Try another.',
  },
  es: {
    title: 'Guías',
    intro: 'Elija su situación. Puede imprimir o compartir cualquier guía.',
    words: 'Palabras de salud',
    wordsIntro: 'Significados sencillos de palabras que oye en la clínica.',
    find: 'Buscar una palabra',
    none: 'Ninguna palabra coincide. Pruebe otra.',
  },
}

export default function Guides() {
  const t = useCopy(copy)
  const { journeys, glossary } = useContent()
  const [query, setQuery] = useState('')
  // The site search and chat helper link here as /guides?term=copay to jump straight to a word.
  const [params] = useSearchParams()
  const term = params.get('term')
  useEffect(() => {
    if (!term) return
    // Wait a moment so this runs after the page's own scroll-to-top on navigation.
    const id = setTimeout(() => document.getElementById(`term-${term}`)?.scrollIntoView({ block: 'center' }), 80)
    return () => clearTimeout(id)
  }, [term])
  const terms = useMemo(() => {
    const fold = (v: string) => v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    const q = fold(query.trim())
    return q ? glossary.filter((g) => fold(`${g.term} ${g.definition}`).includes(q)) : glossary
  }, [query, glossary])

  return (
    <>
      <PageHero title={t.title} intro={t.intro} art={<SpotReferral className="size-56" />} />

      <section className="pb-14">
        <Container>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {journeys.map((j, i) => (
              <li key={j.slug}>
                <Reveal delay={(i % 3) * 0.06} className="h-full">
                  <GuideCard journey={j} showSummary />
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Lattice />

      <section id="glossary" className="py-14" aria-labelledby="words-title">
        <Container>
          <div className="flex items-center gap-5">
            <SpotInterpreter className="hidden size-20 shrink-0 sm:block" />
            <SectionTitle id="words-title" title={t.words} intro={t.wordsIntro} className="mb-0 flex-1" />
          </div>
          <div className="relative mt-8 max-w-md">
            <label htmlFor="glossary-search" className="sr-only">
              {t.find}
            </label>
            <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="glossary-search"
              type="search"
              placeholder={t.find}
              className="pl-12"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {terms.map((g) => (
              <div
                key={g.id}
                id={`term-${g.id}`}
                className={cn('paper-card-soft scroll-mt-28 p-5', g.id === term && 'border-ink bg-amber-soft')}
              >
                <dt className="font-serif text-[1.35rem] leading-snug text-ink">{g.term}</dt>
                <dd className="mt-1 text-muted-foreground">{g.definition}</dd>
              </div>
            ))}
          </dl>
          {terms.length === 0 && <p className="mt-6 text-lg text-muted-foreground">{t.none}</p>}
        </Container>
      </section>
    </>
  )
}
