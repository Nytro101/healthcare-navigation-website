import { useRef, useState, type ComponentType } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Check, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'

import {
  SpotBill,
  SpotBus,
  SpotClinic,
  SpotInterpreter,
  SpotPhone,
  SpotPortal,
  SpotReferral,
} from '@/components/illustrations'
import { Button } from '@/components/ui/button'
import { useContent } from '@/data'
import type { Topic } from '@/data/topics'
import { useCopy, type Localized } from '@/i18n/lang'
import { CopyButton, PrintButton } from './ShareButtons'

const topicArt: Record<string, ComponentType<{ className?: string }>> = {
  start: SpotClinic,
  referral: SpotReferral,
  costs: SpotBill,
  language: SpotInterpreter,
  staff: SpotPhone,
  transport: SpotBus,
  portal: SpotPortal,
}

const copy: Localized<{
  title: string
  note: string
  askAbout: string
  confirm: string
  fullGuide: string
  resources: string
  another: string
  private: string
}> = {
  en: {
    title: 'What do you need help with?',
    note: 'Pick one. Nothing you choose is saved.',
    askAbout: 'Questions to ask about',
    confirm: 'Every office is different. Always confirm with them.',
    fullGuide: 'Read the full guide',
    resources: 'Find resources',
    another: 'Pick another topic',
    private: 'Runs on your device. Nothing is sent or saved.',
  },
  es: {
    title: '¿Con qué necesita ayuda?',
    note: 'Elija una. Nada de lo que elija se guarda.',
    askAbout: 'Preguntas sobre',
    confirm: 'Cada oficina es diferente. Siempre confírmelo con ellos.',
    fullGuide: 'Leer la guía completa',
    resources: 'Buscar recursos',
    another: 'Elegir otro tema',
    private: 'Funciona en su aparato. Nada se envía ni se guarda.',
  },
}

/** Two steps: pick a topic tile, then see questions to ask plus links to the guide and resources. */
export function QuickGuide() {
  const { topics, getJourney } = useContent()
  const t = useCopy(copy)
  const [topicId, setTopicId] = useState<string | null>(null)
  const topic: Topic | undefined = topics.find((x) => x.id === topicId)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  // After the old step animates out, move focus to the new one so keyboard and screen reader users follow.
  function focusNewStep() {
    requestAnimationFrame(() => (topic ? headingRef.current?.focus() : listRef.current?.querySelector('button')?.focus()))
  }

  const journey = topic?.journey ? getJourney(topic.journey) : undefined

  return (
    <div className="paper-card p-5 sm:p-8">
      <AnimatePresence mode="wait" initial={false} onExitComplete={focusNewStep}>
        {!topic ? (
          <motion.div key="step1" ref={listRef} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <h3 className="text-[1.75rem] leading-tight">{t.title}</h3>
            <p className="mt-1 text-muted-foreground">{t.note}</p>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {topics.map((tp) => {
                const Art = topicArt[tp.id] ?? SpotClinic
                return (
                  <li key={tp.id}>
                    <button
                      type="button"
                      onClick={() => setTopicId(tp.id)}
                      className="flex h-full w-full cursor-pointer flex-col items-center gap-2 rounded-[20px] border-[1.5px] border-border bg-background p-4 text-center transition hover:-translate-y-0.5 hover:border-ink"
                    >
                      <Art className="size-16" />
                      <span className="font-semibold leading-snug text-ink">{tp.label}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        ) : (
          <motion.div key="step2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <div className="flex items-center gap-4">
              {(() => {
                const Art = topicArt[topic.id] ?? SpotClinic
                return <Art className="size-16 shrink-0" />
              })()}
              <div>
                <p className="text-muted-foreground">{t.askAbout}</p>
                <h3 ref={headingRef} tabIndex={-1} className="text-[1.75rem] leading-tight outline-none">
                  {topic.label}
                </h3>
              </div>
            </div>
            <ul className="mt-6 space-y-3">
              {topic.questions.map((q) => (
                <li key={q} className="flex gap-3 rounded-2xl bg-background px-4 py-3 text-lg">
                  <span aria-hidden="true" className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-sage text-card">
                    <Check className="size-4" />
                  </span>
                  {q}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-muted-foreground">{t.confirm}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {journey && (
                <Button asChild>
                  <Link to={`/guides/${journey.slug}`}>{t.fullGuide}</Link>
                </Button>
              )}
              {topic.resourceCategory && (
                <Button asChild variant="outline">
                  <Link to={`/directory?category=${encodeURIComponent(topic.resourceCategory)}`}>{t.resources}</Link>
                </Button>
              )}
              <CopyButton text={`${topic.label}\n\n${topic.questions.map((q, i) => `${i + 1}. ${q}`).join('\n')}`} />
              <PrintButton />
            </div>
            <Button variant="ghost" className="mt-4" onClick={() => setTopicId(null)}>
              <ArrowLeft aria-hidden="true" /> {t.another}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="mt-6 flex items-center gap-2 border-t border-border pt-4 text-[0.95rem] text-muted-foreground">
        <Lock aria-hidden="true" className="size-4 shrink-0" />
        {t.private}
      </p>
    </div>
  )
}
