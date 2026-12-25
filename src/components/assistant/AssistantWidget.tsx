import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

import { getAdapter, privacyReply, safetyReply, type ChatMessage } from '@/assistant'
import { useAssistant } from '@/assistant/context'
import { HelperFace } from '@/components/illustrations'
import { site } from '@/config/site'
import { useCopy, useLang, type Localized } from '@/i18n/lang'
import { cn } from '@/lib/utils'

const copy: Localized<{
  launcher: string
  title: string
  subtitle: string
  subtitleAI: string
  hello: string
  placeholder: string
  send: string
  close: string
  thinking: string
  error: string
  suggestions: string[]
}> = {
  en: {
    launcher: 'Ask CarePath',
    title: 'CarePath helper',
    subtitle: 'Searches our guides. Not a person or a doctor.',
    subtitleAI: 'An AI helper. Not a person or a doctor. It can make mistakes.',
    hello: 'Hi! Ask me about referrals, bills, interpreters or patient portals. Please don’t share personal details.',
    placeholder: 'Type a question…',
    send: 'Send',
    close: 'Close helper',
    thinking: 'Looking…',
    error: 'Sorry, something went wrong. Please try again, or browse the guides.',
    suggestions: ['My referral never got scheduled', 'What is a copay?', 'I need an interpreter'],
  },
  es: {
    launcher: 'Pregúntele a CarePath',
    title: 'Ayudante de CarePath',
    subtitle: 'Busca en nuestras guías. No es una persona ni un médico.',
    subtitleAI: 'Un ayudante con IA. No es una persona ni un médico. Puede equivocarse.',
    hello: '¡Hola! Pregúnteme sobre referencias, facturas, intérpretes o portales del paciente. Por favor no comparta datos personales.',
    placeholder: 'Escriba una pregunta…',
    send: 'Enviar',
    close: 'Cerrar ayudante',
    thinking: 'Buscando…',
    error: 'Perdón, algo salió mal. Intente otra vez o vea las guías.',
    suggestions: ['Nunca me dieron cita con el especialista', '¿Qué es un copago?', 'Necesito un intérprete'],
  },
}

let nextId = 0
const id = () => `m${++nextId}`

/**
 * Floating chat helper. All answers come from the adapter chosen in `src/assistant/index.ts`.
 * Emergency and privacy checks run first and never reach the adapter.
 * Messages live only in memory: closing the tab erases them.
 */
export function AssistantWidget() {
  const { isOpen, draft, open, close } = useAssistant()
  const { lang } = useLang()
  const t = useCopy(copy)
  const { pathname } = useLocation()
  const adapter = useMemo(() => getAdapter(), [])
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const launcherRef = useRef<HTMLButtonElement>(null)

  // When the panel opens (or is reopened with a new draft), copy the draft into the input.
  // Done during render, as React recommends for state that follows a prop.
  const openKey = isOpen ? `open|${draft}` : 'closed'
  const [seenKey, setSeenKey] = useState(openKey)
  if (openKey !== seenKey) {
    setSeenKey(openKey)
    if (isOpen) setInput(draft)
  }

  useEffect(() => {
    if (isOpen) requestAnimationFrame(() => inputRef.current?.focus())
  }, [isOpen, draft])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, busy])

  if (!site.assistant.enabled) return null

  // The launcher is hidden while the panel is open; focus it again once it is back.
  const closePanel = () => {
    close()
    requestAnimationFrame(() => requestAnimationFrame(() => launcherRef.current?.focus()))
  }

  async function send(text: string) {
    const q = text.trim()
    if (!q || busy) return
    setInput('')
    const user: ChatMessage = { id: id(), role: 'user', text: q }

    const blocked = privacyReply(q, lang)
    if (blocked) {
      // Personal details are not kept in the conversation or sent anywhere.
      setMessages((m) => [...m, { id: id(), role: 'assistant', text: blocked.text, kind: 'safety' }])
      return
    }
    const safety = safetyReply(q, lang)
    if (safety) {
      setMessages((m) => [...m, user, { id: id(), role: 'assistant', text: safety.text, kind: 'safety' }])
      return
    }

    const history = [...messages.filter((m) => m.kind !== 'safety' && m.kind !== 'error'), user]
    setMessages((m) => [...m, user])
    setBusy(true)
    try {
      const reply = await adapter.reply({
        messages: history.slice(-10).map(({ role, text: tx }) => ({ role, text: tx })),
        lang,
        page: pathname,
      })
      setMessages((m) => [...m, { id: id(), role: 'assistant', ...reply }])
    } catch {
      setMessages((m) => [...m, { id: id(), role: 'assistant', text: t.error, kind: 'error' }])
    } finally {
      setBusy(false)
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    void send(input)
  }

  return (
    <div className="print:hidden">
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            ref={launcherRef}
            type="button"
            onClick={() => open()}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-4 right-4 z-40 flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-card bg-ink py-1.5 pl-1.5 pr-5 font-semibold text-card shadow-[0_10px_30px_rgba(18,52,59,0.25)] hover:-translate-y-0.5 sm:bottom-6 sm:right-6"
          >
            <HelperFace className="size-10 rounded-full bg-card" />
            {t.launcher}
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-modal="false"
            aria-labelledby="assistant-title"
            onKeyDown={(e) => e.key === 'Escape' && closePanel()}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="paper-card shadow-[0_16px_48px_rgba(18,52,59,0.22)] fixed inset-x-3 bottom-3 z-50 flex max-h-[min(36rem,calc(100svh-1.5rem))] flex-col overflow-hidden sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[24rem]"
          >
            <header className="flex items-center gap-3 border-b border-border bg-sage-soft px-4 py-3">
              <HelperFace className="size-11 shrink-0" />
              <div className="min-w-0 flex-1">
                <h2 id="assistant-title" className="text-xl leading-tight">
                  {t.title}
                </h2>
                <p className="text-[0.875rem] leading-snug text-muted-foreground">{adapter.isAI ? t.subtitleAI : t.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={closePanel}
                aria-label={t.close}
                className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-card"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </header>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
              <Bubble role="assistant">{t.hello}</Bubble>
              {messages.length === 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {t.suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => void send(s)}
                      className="cursor-pointer rounded-full border border-ink/40 bg-card px-3 py-1.5 text-left text-[0.9rem] text-ink hover:border-ink hover:bg-secondary"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              {messages.map((m) => (
                <Bubble key={m.id} role={m.role} kind={m.kind}>
                  <span className="whitespace-pre-line">{m.text}</span>
                  {m.links && m.links.length > 0 && (
                    <span className="mt-2 flex flex-col gap-1">
                      {m.links.map((l) => (
                        <Link
                          key={l.to}
                          to={l.to}
                          className="font-semibold text-terracotta-text underline decoration-terracotta/50 underline-offset-4 hover:decoration-terracotta-text"
                        >
                          {l.label}
                        </Link>
                      ))}
                    </span>
                  )}
                </Bubble>
              ))}
              {busy && <Bubble role="assistant">{t.thinking}</Bubble>}
            </div>

            <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-border bg-card p-3">
              <label htmlFor="assistant-input" className="sr-only">
                {t.placeholder}
              </label>
              <input
                id="assistant-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.placeholder}
                autoComplete="off"
                maxLength={500}
                className="min-h-12 min-w-0 flex-1 rounded-2xl border-[1.5px] border-input bg-background px-4 text-base outline-none focus:border-ink"
              />
              <button
                type="submit"
                disabled={!input.trim() || busy}
                aria-label={t.send}
                className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-2xl bg-ink text-card disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ArrowUp aria-hidden="true" className="size-5" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  )
}

function Bubble({ role, kind, children }: { role: 'user' | 'assistant'; kind?: ChatMessage['kind']; children: React.ReactNode }) {
  return (
    <p
      className={cn(
        'flex max-w-[88%] flex-col rounded-2xl px-4 py-2.5 text-[0.95rem] leading-relaxed',
        role === 'user' ? 'ml-auto rounded-br-md bg-ink text-card' : 'rounded-bl-md border border-border bg-background text-foreground',
        kind === 'safety' && 'border-[1.5px] border-alert bg-terracotta-soft font-semibold text-ink',
      )}
    >
      {children}
    </p>
  )
}
