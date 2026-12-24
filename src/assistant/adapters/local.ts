import { getContent } from '@/data'
import type { AssistantAdapter, AssistantReply, ChatLink } from '../types'

/**
 * Offline "brain": no AI, no network. It matches the question against CarePath's own
 * guides, quick-guide topics and glossary, and answers with what it finds. This keeps
 * the chat useful (and safe) until a real AI backend is connected.
 */

const stop = new Set(
  'a an the i my me is are do does how what where who when can to of for and or in on with it this that be get got have need not you your una un el la los las y o de del en con que como donde cuando quien puedo mi me es son para por lo se no tengo necesito'.split(
    ' ',
  ),
)

const words = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stop.has(w))

/** Rough stem so "bills" matches "bill" and "referencias" matches "referencia". */
const stem = (w: string) => w.replace(/(es|s)$/, '')

function score(query: string[], text: string) {
  const hay = new Set(words(text).map(stem))
  return query.reduce((n, w) => n + (hay.has(w) ? 1 : 0), 0)
}

const copy = {
  en: {
    found: (title: string) => `This guide should help: “${title}”.`,
    firstStep: (step: string) => `A good first step: ${step}`,
    term: (term: string, def: string) => `${term}: ${def}`,
    ask: 'Questions you could ask:',
    none: 'I couldn’t find that in CarePath’s guides. Try different words, or browse all guides. For health questions, please ask your clinic.',
    allGuides: 'All guides',
    resources: 'Find resources',
  },
  es: {
    found: (title: string) => `Esta guía le puede ayudar: “${title}”.`,
    firstStep: (step: string) => `Un buen primer paso: ${step}`,
    term: (term: string, def: string) => `${term}: ${def}`,
    ask: 'Preguntas que puede hacer:',
    none: 'No encontré eso en las guías de CarePath. Pruebe con otras palabras o vea todas las guías. Para preguntas de salud, pregunte en su clínica.',
    allGuides: 'Todas las guías',
    resources: 'Buscar recursos',
  },
}

export const localAdapter: AssistantAdapter = {
  id: 'guide-search',
  isAI: false,
  async reply({ messages, lang }) {
    const c = getContent(lang)
    const t = copy[lang]
    const last = [...messages].reverse().find((m) => m.role === 'user')?.text ?? ''
    const q = words(last).map(stem)
    const parts: string[] = []
    const links: ChatLink[] = []

    // A glossary word asked about directly ("what is a copay?").
    const term = c.glossary
      .map((g) => ({ g, n: score(q, g.term) * 3 + score(q, g.definition) }))
      .sort((a, b) => b.n - a.n)[0]
    if (term && score(q, term.g.term) > 0) {
      parts.push(t.term(term.g.term, term.g.definition))
      links.push({ label: term.g.term, to: `/guides?term=${term.g.id}` })
    }

    const guide = c.journeys
      .map((j) => ({ j, n: score(q, j.title) * 3 + score(q, j.summary) * 2 + score(q, j.whatThisIs) + score(q, j.steps.map((s) => s.title).join(' ')) }))
      .sort((a, b) => b.n - a.n)[0]
    const topic = c.topics
      .map((tp) => ({ tp, n: score(q, tp.label) * 3 + score(q, tp.hint) + score(q, tp.questions.join(' ')) }))
      .sort((a, b) => b.n - a.n)[0]

    if (guide && guide.n > 0) {
      parts.push(t.found(guide.j.title))
      parts.push(t.firstStep(guide.j.steps[0].body))
      links.push({ label: guide.j.title, to: `/guides/${guide.j.slug}` })
    } else if (topic && topic.n > 0) {
      parts.push(`${t.ask}\n• ${topic.tp.questions.slice(0, 3).join('\n• ')}`)
      if (topic.tp.journey) {
        const j = c.getJourney(topic.tp.journey)
        if (j) links.push({ label: j.title, to: `/guides/${j.slug}` })
      }
      if (topic.tp.resourceCategory) {
        links.push({ label: t.resources, to: `/directory?category=${encodeURIComponent(topic.tp.resourceCategory)}` })
      }
    }

    const reply: AssistantReply = parts.length
      ? { text: parts.join('\n\n'), links }
      : { text: t.none, links: [{ label: t.allGuides, to: '/guides' }] }
    return reply
  },
}
