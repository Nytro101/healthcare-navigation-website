import { useMemo, useState, type ComponentType } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, BadgeCheck, Globe, MapPin, Phone, Search, X } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'

import { SpotBill, SpotBus, SpotClinic, SpotClipboard, SpotHeart, SpotInterpreter } from '@/components/illustrations'
import { Container, PageHero } from '@/components/section'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { NativeSelect } from '@/components/ui/select'
import { useContent, type Content } from '@/data'
import type { Resource, ResourceCategory } from '@/data/types'
import { useCopy, type Localized } from '@/i18n/lang'
import { cn } from '@/lib/utils'

const categoryArt: Record<ResourceCategory, ComponentType<{ className?: string }>> = {
  'Clinics & health centers': SpotClinic,
  'Bills & financial help': SpotBill,
  'Language help': SpotInterpreter,
  Transportation: SpotBus,
  'Insurance & enrollment help': SpotClipboard,
  'Food & basic needs': SpotHeart,
}

interface DirCopy {
  title: string
  intro: string
  sampleTitle: string
  sampleLine: string
  suggest: string
  all: string
  search: string
  searchPlaceholder: string
  language: string
  anyLanguage: string
  results: (n: number) => string
  clear: string
  none: string
  verified: string
  recheck: string
  sample: string
  area: string
  who: string
  cost: string
  languages: string
  website: string
  newTab: string
}

const copy: Localized<DirCopy> = {
  en: {
    title: 'Resources',
    intro: 'Help near Houston and Katy. We mark a listing “Checked” only after we confirm it.',
    sampleTitle: 'These are samples for now.',
    sampleLine: 'We are calling our first local organizations to check them.',
    suggest: 'Suggest one',
    all: 'All',
    search: 'Search resources',
    searchPlaceholder: 'Try “clinic” or “Katy”',
    language: 'Language',
    anyLanguage: 'Any language',
    results: (n) => `${n} ${n === 1 ? 'result' : 'results'}`,
    clear: 'Clear',
    none: 'Nothing matches. Try another word, or ask a clinic’s front desk who they recommend.',
    verified: 'Checked',
    recheck: 'Needs re-checking',
    sample: 'Sample, not a real organization',
    area: 'Area',
    who: 'Who can use it',
    cost: 'Cost',
    languages: 'Languages',
    website: 'Website',
    newTab: '(opens in a new tab)',
  },
  es: {
    title: 'Recursos',
    intro: 'Ayuda cerca de Houston y Katy. Solo marcamos un recurso como “Revisado” después de confirmarlo.',
    sampleTitle: 'Por ahora son ejemplos.',
    sampleLine: 'Estamos llamando a las primeras organizaciones locales para revisarlas.',
    suggest: 'Sugerir una',
    all: 'Todos',
    search: 'Buscar recursos',
    searchPlaceholder: 'Pruebe “clínica” o “Katy”',
    language: 'Idioma',
    anyLanguage: 'Cualquier idioma',
    results: (n) => `${n} ${n === 1 ? 'resultado' : 'resultados'}`,
    clear: 'Borrar',
    none: 'Nada coincide. Pruebe otra palabra, o pregunte en la recepción de una clínica a quién recomiendan.',
    verified: 'Revisado',
    recheck: 'Hay que revisarlo otra vez',
    sample: 'Ejemplo, no es una organización real',
    area: 'Zona',
    who: 'Quién puede usarlo',
    cost: 'Costo',
    languages: 'Idiomas',
    website: 'Sitio web',
    newTab: '(se abre en otra pestaña)',
  },
}

const fold = (v: string) => v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

function ResourceCard({ r, t, c }: { r: Resource; t: DirCopy; c: Content }) {
  const isSample = r.verification_status === 'sample'
  const Art = categoryArt[r.category]
  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.2 }}
      className="paper-card flex flex-col p-5 sm:p-6"
    >
      <div className="flex items-start gap-4">
        <Art className="size-16 shrink-0" />
        <div className="min-w-0">
          <p className="font-semibold text-terracotta-text">{c.categoryLabel(r.category)}</p>
          <h3 className="text-[1.5rem] leading-snug">{r.name}</h3>
        </div>
      </div>
      <div className="mt-3">
        {r.verification_status === 'verified' ? (
          <Badge variant="success">
            <BadgeCheck aria-hidden="true" /> {t.verified} {r.last_verified}
          </Badge>
        ) : r.verification_status === 'needs-review' ? (
          <Badge variant="warning">
            <AlertTriangle aria-hidden="true" /> {t.recheck}
          </Badge>
        ) : (
          <Badge variant="outline">{t.sample}</Badge>
        )}
      </div>
      <p className="mt-3 text-muted-foreground">{r.description}</p>
      <dl className="mt-4 grid gap-2 rounded-2xl bg-background p-4 text-[0.98rem]">
        {(
          [
            [t.area, r.service_area],
            [t.who, r.eligibility],
            [t.cost, r.cost],
            [t.languages, r.languages.map(c.languageLabel).join(', ')],
          ] as const
        ).map(([k, v]) =>
          v ? (
            <div key={k} className="grid gap-x-3 sm:grid-cols-[9rem_1fr]">
              <dt className="font-semibold text-ink">{k}</dt>
              <dd>{v}</dd>
            </div>
          ) : null,
        )}
      </dl>
      {!isSample && (r.phone || r.website || r.address) && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {r.phone && (
            <Button asChild size="sm">
              <a href={`tel:${r.phone.replace(/[^\d+]/g, '')}`}>
                <Phone aria-hidden="true" /> {r.phone}
              </a>
            </Button>
          )}
          {r.website && (
            <Button asChild size="sm" variant="outline">
              <a href={r.website} target="_blank" rel="noreferrer">
                <Globe aria-hidden="true" /> {t.website}
                <span className="sr-only"> {t.newTab}</span>
              </a>
            </Button>
          )}
          {r.address && (
            <span className="flex items-center gap-1 text-muted-foreground">
              <MapPin aria-hidden="true" className="size-4" /> {r.address}
            </span>
          )}
        </div>
      )}
    </motion.li>
  )
}

export default function Directory() {
  const t = useCopy(copy)
  const c = useContent()
  const { resources, resourceCategories } = c
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [language, setLanguage] = useState('')
  const category = (params.get('category') ?? '') as ResourceCategory | ''
  const allLanguages = useMemo(() => [...new Set(resources.flatMap((r) => r.languages))].sort(), [resources])

  function setCategory(next: string) {
    const p = new URLSearchParams(params)
    if (next) p.set('category', next)
    else p.delete('category')
    setParams(p, { replace: true })
  }

  const results = useMemo(() => {
    const q = fold(query.trim())
    return resources.filter(
      (r) =>
        (!category || r.category === category) &&
        (!language || r.languages.includes(language)) &&
        (!q || fold([r.name, r.description, r.service_area, r.eligibility, c.categoryLabel(r.category)].join(' ')).includes(q)),
    )
  }, [query, category, language, resources, c])

  const verifiedCount = resources.filter((r) => r.verification_status === 'verified').length
  const filtersOn = Boolean(query || category || language)

  const chip = (active: boolean) =>
    cn(
      'flex min-h-12 cursor-pointer items-center gap-2 rounded-full border-[1.5px] py-1 pl-1.5 pr-4 font-semibold transition',
      active ? 'border-ink bg-ink text-card' : 'border-border bg-card text-ink hover:border-ink',
    )

  return (
    <>
      <PageHero title={t.title} intro={t.intro} art={<SpotClinic className="size-56" />} />

      <Container className="pb-12">
        {verifiedCount === 0 && (
          <div className="mb-8 flex flex-wrap items-center gap-3 rounded-[24px] bg-amber-soft px-5 py-4 text-ink">
            <AlertTriangle aria-hidden="true" className="size-6 shrink-0" />
            <p className="flex-1">
              <strong className="font-semibold">{t.sampleTitle}</strong> {t.sampleLine}
            </p>
            <Link to="/contact" className="font-semibold underline underline-offset-4">
              {t.suggest}
            </Link>
          </div>
        )}

        {/* Type of help, as picture chips */}
        <div role="group" aria-label={t.title} className="flex flex-wrap gap-2.5">
          <button type="button" aria-pressed={!category} onClick={() => setCategory('')} className={cn(chip(!category), 'pl-4')}>
            {t.all}
          </button>
          {resourceCategories.map((cat) => {
            const Art = categoryArt[cat]
            return (
              <button key={cat} type="button" aria-pressed={category === cat} onClick={() => setCategory(cat)} className={chip(category === cat)}>
                <Art className="size-9" />
                {c.categoryLabel(cat)}
              </button>
            )
          })}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_16rem]">
          <div className="relative">
            <label htmlFor="dir-search" className="sr-only">
              {t.search}
            </label>
            <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="dir-search"
              type="search"
              placeholder={t.searchPlaceholder}
              className="pl-12"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="dir-language" className="sr-only">
              {t.language}
            </label>
            <NativeSelect id="dir-language" value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="">{t.anyLanguage}</option>
              {allLanguages.map((l) => (
                <option key={l} value={l}>
                  {c.languageLabel(l)}
                </option>
              ))}
            </NativeSelect>
          </div>
        </div>

        <div className="mt-6 flex min-h-10 items-center justify-between gap-4">
          <p aria-live="polite" className="text-lg font-semibold text-ink">
            {t.results(results.length)}
          </p>
          {filtersOn && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setQuery('')
                setLanguage('')
                setCategory('')
              }}
            >
              <X aria-hidden="true" /> {t.clear}
            </Button>
          )}
        </div>

        <ul className="mt-4 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {results.map((r) => (
              <ResourceCard key={r.id} r={r} t={t} c={c} />
            ))}
          </AnimatePresence>
        </ul>
        {results.length === 0 && <p className="mt-6 rounded-[24px] bg-secondary p-6 text-lg">{t.none}</p>}
      </Container>
    </>
  )
}
