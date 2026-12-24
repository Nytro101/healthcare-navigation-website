import { useEffect, type ReactNode } from 'react'
import { AlertTriangle, ArrowLeft, ArrowUpRight, Check, ChevronDown, Clock, Lightbulb, MessageCircle, Phone, User } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

import { useAssistant } from '@/assistant/context'
import { GuideSpot } from '@/components/illustrations'
import { Reveal } from '@/components/Reveal'
import { CopyButton, PrintButton } from '@/components/ShareButtons'
import { Container, Lattice } from '@/components/section'
import { Button } from '@/components/ui/button'
import { site } from '@/config/site'
import { useContent } from '@/data'
import type { Journey } from '@/data/types'
import { useCopy, type Localized } from '@/i18n/lang'
import NotFound from './NotFound'

interface GuideCopy {
  all: string
  copyShare: string
  printGuide: string
  ask: string
  askDraft: (title: string) => string
  whatThisIs: string
  youCanAsk: string
  steps: string
  who: string
  when: string
  say: string
  copyLine: string
  more: string
  stuck: string
  words: string
  writeDown: string
  writeDownItems: string[]
  local: string
  notVerified: string
  lastChecked: string
  resources: string
  next: string
  footnote: (date: string) => string
  stepLabel: (n: number) => string
  emergency: string
}

const copy: Localized<GuideCopy> = {
  en: {
    all: 'All guides',
    copyShare: 'Copy to share',
    printGuide: 'Print',
    ask: 'Ask about this',
    askDraft: (title) => `${title}: `,
    whatThisIs: 'What this is',
    youCanAsk: 'You can always ask',
    steps: 'What usually happens',
    who: 'Who',
    when: 'When',
    say: 'What to say',
    copyLine: 'Copy',
    more: 'More help',
    stuck: 'If things get stuck',
    words: 'Words in this guide',
    writeDown: 'Write down on every call',
    writeDownItems: ['Date and time', 'Name of the person', 'What they said', 'The next step, and who does it'],
    local: 'Houston and Katy notes',
    notVerified: 'Not verified yet. Check before relying on this.',
    lastChecked: 'Last checked',
    resources: 'Find related resources',
    next: 'Next guide',
    footnote: (d) => `General, nonmedical information, last reviewed ${d}. Offices differ, so always confirm with them.`,
    stepLabel: (n) => `Step ${n}`,
    emergency: site.emergency.text,
  },
  es: {
    all: 'Todas las guías',
    copyShare: 'Copiar para compartir',
    printGuide: 'Imprimir',
    ask: 'Preguntar sobre esto',
    askDraft: (title) => `${title}: `,
    whatThisIs: 'Qué es',
    youCanAsk: 'Siempre puede pedir',
    steps: 'Lo que suele pasar',
    who: 'Quién',
    when: 'Cuándo',
    say: 'Qué decir',
    copyLine: 'Copiar',
    more: 'Más ayuda',
    stuck: 'Si algo se atora',
    words: 'Palabras de esta guía',
    writeDown: 'Anote en cada llamada',
    writeDownItems: ['Fecha y hora', 'Nombre de la persona', 'Lo que dijo', 'El siguiente paso, y quién lo hace'],
    local: 'Notas de Houston y Katy',
    notVerified: 'Todavía no está verificado. Confírmelo antes de usarlo.',
    lastChecked: 'Revisado por última vez',
    resources: 'Buscar recursos relacionados',
    next: 'Siguiente guía',
    footnote: (d) => `Información general, no médica, revisada por última vez el ${d}. Cada oficina es diferente, así que siempre confírmelo con ellos.`,
    stepLabel: (n) => `Paso ${n}`,
    emergency: 'Si es una emergencia médica, llame al 911. Para una crisis de salud mental, llame o envíe un texto al 988.',
  },
}

/** Turns a guide into plain text for copying into a text message or WhatsApp. */
function journeyAsText(j: Journey, t: GuideCopy) {
  return [
    j.title,
    '',
    ...j.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`),
    '',
    `${t.say}:`,
    ...j.scripts.map((s) => `- ${s.situation}: "${s.say}"`),
    '',
    t.emergency,
  ].join('\n')
}

/** A folded section. Opens by itself when the page is printed, so handouts are complete. */
function Fold({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group paper-card-soft open:border-ink">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-serif text-[1.35rem] text-ink [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown aria-hidden="true" className="size-5 shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <div className="px-5 pb-5">{children}</div>
    </details>
  )
}

export default function GuideDetail() {
  const { slug = '' } = useParams()
  const { getJourney, journeys, glossaryById } = useContent()
  const t = useCopy(copy)
  const assistant = useAssistant()
  const journey = getJourney(slug)

  // Open every folded section before printing.
  useEffect(() => {
    const open = () => document.querySelectorAll('article details').forEach((d) => d.setAttribute('open', ''))
    window.addEventListener('beforeprint', open)
    return () => window.removeEventListener('beforeprint', open)
  }, [])

  if (!journey) return <NotFound />
  const next = journeys[(journeys.indexOf(journey) + 1) % journeys.length]

  return (
    <article>
      {/* HEADER */}
      <Container className="grid grid-cols-1 items-center gap-8 pb-10 pt-8 sm:pt-12 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div>
          <Link
            to="/guides"
            className="inline-flex items-center gap-1.5 font-semibold text-ink underline decoration-shadow-line underline-offset-4 hover:decoration-ink print:hidden"
          >
            <ArrowLeft aria-hidden="true" className="size-4" /> {t.all}
          </Link>
          <h1 className="mt-5 max-w-3xl text-[clamp(2.4rem,5.4vw,4.2rem)] leading-[1.04] tracking-[-0.035em]">{journey.title}</h1>
          <p className="mt-4 max-w-2xl text-xl leading-relaxed text-muted-foreground">{journey.summary}</p>
          <div className="mt-7 flex flex-wrap gap-3 print:hidden">
            {site.assistant.enabled && (
              <Button onClick={() => assistant.open(t.askDraft(journey.title))}>
                <MessageCircle aria-hidden="true" /> {t.ask}
              </Button>
            )}
            <PrintButton label={t.printGuide} />
            <CopyButton text={journeyAsText(journey, t)} label={t.copyShare} />
          </div>
        </div>
        <div className="hidden size-64 place-items-center rounded-full border-[1.5px] border-ink bg-card shadow-[5px_5px_0_-1.5px_var(--background),5px_5px_0_0_var(--shadow-line)] lg:grid print:hidden">
          <GuideSpot slug={journey.slug} className="size-48" />
        </div>
      </Container>

      {/* WHAT THIS IS + RIGHTS */}
      <Container className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <section aria-labelledby="what" className="rounded-[24px] bg-amber-soft p-6 sm:p-7">
          <h2 id="what" className="flex items-center gap-3 text-[1.6rem]">
            <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-card">
              <Lightbulb className="size-5 text-ink" />
            </span>
            {t.whatThisIs}
          </h2>
          <p className="mt-3 text-lg leading-relaxed">{journey.whatThisIs}</p>
        </section>
        <section aria-labelledby="rights" className="rounded-[24px] bg-sage-soft p-6 sm:p-7">
          <h2 id="rights" className="text-[1.6rem]">
            {t.youCanAsk}
          </h2>
          <ul className="mt-3 space-y-2.5">
            {journey.rights.map((r) => (
              <li key={r} className="flex gap-3">
                <span aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-sage text-card">
                  <Check className="size-4" />
                </span>
                {r}
              </li>
            ))}
          </ul>
        </section>
      </Container>

      {/* STEPS */}
      <section aria-labelledby="steps" className="py-14">
        <Container>
          <h2 id="steps" className="title-rule text-[clamp(2rem,4vw,3rem)] leading-[1.05]">
            {t.steps}
          </h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-2">
            {journey.steps.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={(i % 2) * 0.06} className="h-full">
                  <div className="paper-card flex h-full gap-4 p-5 sm:p-6">
                    <span
                      aria-hidden="true"
                      className="grid size-12 shrink-0 place-items-center rounded-full bg-terracotta font-serif text-xl text-card"
                    >
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[1.4rem] leading-snug">
                        <span className="sr-only">{t.stepLabel(i + 1)}: </span>
                        {step.title}
                      </h3>
                      {(step.who || step.timing) && (
                        <p className="mt-2 flex flex-wrap gap-2">
                          {step.who && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-0.5 text-[0.9rem] font-semibold text-ink">
                              <User aria-hidden="true" className="size-4" />
                              <span className="sr-only">{t.who}: </span>
                              {step.who}
                            </span>
                          )}
                          {step.timing && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-0.5 text-[0.9rem] font-semibold text-ink">
                              <Clock aria-hidden="true" className="size-4" />
                              <span className="sr-only">{t.when}: </span>
                              {step.timing}
                            </span>
                          )}
                        </p>
                      )}
                      <p className="mt-3 leading-relaxed">{step.body}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <Lattice />

      {/* WHAT TO SAY: speech bubbles */}
      <section aria-labelledby="say" className="py-14">
        <Container>
          <h2 id="say" className="title-rule text-[clamp(2rem,4vw,3rem)] leading-[1.05]">
            {t.say}
          </h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {journey.scripts.map((s) => (
              <figure key={s.situation}>
                <figcaption className="mb-2 flex items-center gap-2 font-semibold text-muted-foreground">
                  <Phone aria-hidden="true" className="size-4" />
                  {s.situation}
                </figcaption>
                <div className="relative rounded-[24px] rounded-bl-md border-[1.5px] border-ink bg-card p-5 pr-5 sm:p-6">
                  <blockquote className="font-serif text-[1.3rem] italic leading-relaxed text-ink">“{s.say}”</blockquote>
                  <div className="mt-4">
                    <CopyButton text={s.say} label={t.copyLine} />
                  </div>
                </div>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* MORE HELP: folded so the page stays short */}
      <section aria-labelledby="more" className="pb-10 pt-4">
        <Container className="max-w-4xl">
          <h2 id="more" className="title-rule text-[clamp(2rem,4vw,3rem)] leading-[1.05]">
            {t.more}
          </h2>
          <div className="mt-8 space-y-3">
            <Fold title={t.stuck}>
              <ul className="space-y-3">
                {journey.ifStuck.map((s) => (
                  <li key={s} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-terracotta" />
                    {s}
                  </li>
                ))}
              </ul>
            </Fold>
            <Fold title={t.writeDown}>
              <ul className="grid gap-2 sm:grid-cols-2">
                {t.writeDownItems.map((w) => (
                  <li key={w} className="flex items-center gap-3 rounded-2xl bg-background px-4 py-2.5">
                    <span aria-hidden="true" className="size-4 shrink-0 rounded border-[1.5px] border-ink" />
                    {w}
                  </li>
                ))}
              </ul>
            </Fold>
            <Fold title={t.words}>
              <dl className="grid gap-4 sm:grid-cols-2">
                {journey.terms.map((id) => {
                  const g = glossaryById[id]
                  if (!g) return null
                  return (
                    <div key={id}>
                      <dt className="font-semibold text-ink">{g.term}</dt>
                      <dd className="text-muted-foreground">{g.definition}</dd>
                    </div>
                  )
                })}
              </dl>
            </Fold>
            {journey.localNotes && journey.localNotes.length > 0 && (
              <Fold title={t.local}>
                <ul className="space-y-4">
                  {journey.localNotes.map((n) => (
                    <li key={n.text}>
                      {!n.verified && (
                        <p className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-amber-soft px-3 py-0.5 text-[0.9rem] font-semibold text-ink">
                          <AlertTriangle aria-hidden="true" className="size-4" /> {t.notVerified}
                        </p>
                      )}
                      <p>{n.text}</p>
                      {n.verified && n.lastChecked && (
                        <p className="text-muted-foreground">
                          {t.lastChecked} {n.lastChecked}
                          {n.source ? `. ${n.source}` : ''}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </Fold>
            )}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 print:hidden">
            {journey.resourceCategory && (
              <Link
                to={`/directory?category=${encodeURIComponent(journey.resourceCategory)}`}
                className="paper-card group flex items-center justify-between gap-3 p-5 font-semibold text-ink"
              >
                {t.resources}
                <ArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
              </Link>
            )}
            <Link to={`/guides/${next.slug}`} className="paper-card group flex items-center gap-4 p-5">
              <GuideSpot slug={next.slug} className="size-14 shrink-0" />
              <span>
                <span className="block text-muted-foreground">{t.next}</span>
                <span className="block font-serif text-xl leading-snug text-ink group-hover:underline">{next.title}</span>
              </span>
            </Link>
          </div>

          <p className="mt-10 text-[0.95rem] text-muted-foreground">
            {t.footnote(site.contentLastReviewed)} {t.emergency}
          </p>
        </Container>
      </section>
    </article>
  )
}
