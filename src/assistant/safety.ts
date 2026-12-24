import type { Lang } from '@/i18n/lang'
import type { AssistantReply } from './types'

/**
 * Safety checks that run in the browser BEFORE any adapter sees a message.
 * A future AI backend must repeat these checks on the server too: never rely on the
 * browser alone. Keep both lists in sync with `systemPrompt.ts`.
 */

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

// Words that mean "get human help now". Kept broad on purpose: a false alarm costs one extra message.
const emergencyWords = [
  // English
  'emergency', 'chest pain', 'can t breathe', 'cant breathe', 'not breathing', 'unconscious', 'passed out', 'overdose',
  'bleeding a lot', 'heavy bleeding', 'stroke', 'heart attack', 'seizure', 'choking', 'poison',
  // Spanish
  'emergencia', 'dolor de pecho', 'no puedo respirar', 'no respira', 'inconsciente', 'desmayo', 'sobredosis',
  'sangrado fuerte', 'derrame', 'ataque al corazon', 'infarto', 'convulsion', 'ahogando', 'veneno',
]

const crisisWords = [
  'suicide', 'suicidal', 'kill myself', 'end my life', 'hurt myself', 'self harm', 'want to die', 'abuse', 'abused', 'unsafe at home',
  'suicidio', 'suicidarme', 'matarme', 'quitarme la vida', 'hacerme dano', 'lastimarme', 'quiero morir', 'abuso', 'me pegan', 'no estoy seguro en casa', 'no estoy segura en casa',
]

const copy = {
  en: {
    emergency:
      'This sounds like it could be an emergency. Please call 911 now. I’m only a website helper and can’t help with emergencies.',
    crisis:
      'I’m really sorry you’re going through this. You can call or text 988 any time to talk with someone now. If you are in danger, call 911.',
    privacy:
      'Please don’t share personal details like birth dates, ID, insurance or Social Security numbers, emails or phone numbers here. Ask your question without them.',
  },
  es: {
    emergency:
      'Esto podría ser una emergencia. Por favor llame al 911 ahora. Solo soy un ayudante del sitio web y no puedo ayudar con emergencias.',
    crisis:
      'Siento mucho que esté pasando por esto. Puede llamar o enviar un texto al 988 en cualquier momento para hablar con alguien. Si está en peligro, llame al 911.',
    privacy:
      'Por favor no comparta datos personales como fechas de nacimiento, números de identificación, de seguro o de Seguro Social, correos o teléfonos. Haga su pregunta sin ellos.',
  },
}

/** Returns a fixed reply if the message needs 911 / 988 instead of an answer. */
export function safetyReply(text: string, lang: Lang): AssistantReply | null {
  const t = ` ${normalize(text).replace(/[^a-z0-9 ]/g, ' ')} `
  if (crisisWords.some((w) => t.includes(` ${w}`))) return { text: copy[lang].crisis }
  if (emergencyWords.some((w) => t.includes(` ${w}`))) return { text: copy[lang].emergency }
  return null
}

// Dates, long digit runs (ID, insurance, phone), Social Security shape, and email addresses.
const privatePatterns = [
  /\b\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4}\b/,
  /\b\d{3}-?\d{2}-?\d{4}\b/,
  /\d[\d\s-]{7,}\d/,
  /[^\s@]+@[^\s@]+\.[a-z]{2,}/i,
]

/** Returns a notice if the message seems to contain personal details. The message is then not sent. */
export function privacyReply(text: string, lang: Lang): AssistantReply | null {
  return privatePatterns.some((p) => p.test(text)) ? { text: copy[lang].privacy } : null
}
