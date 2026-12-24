import type { Lang } from '@/i18n/lang'

/**
 * The contract every assistant "brain" follows. Today the site uses the offline
 * `localAdapter` (it searches CarePath's own guides). Later, an AI model can be plugged
 * in through `httpAdapter` without changing the chat window or any page.
 */

export type ChatRole = 'user' | 'assistant'

/** A link the assistant suggests, always to a page on this site (e.g. "/guides/referral"). */
export interface ChatLink {
  label: string
  to: string
}

export interface ChatMessage {
  id: string
  role: ChatRole
  text: string
  links?: ChatLink[]
  /** `safety`: an emergency or privacy notice that bypassed the adapter. `error`: something failed. */
  kind?: 'normal' | 'safety' | 'error'
}

/** What is sent to an adapter. Only the conversation text, the language and the current page. */
export interface AssistantRequest {
  messages: { role: ChatRole; text: string }[]
  lang: Lang
  /** The page the visitor is on, e.g. "/guides/medical-bill", so answers can stay on topic. */
  page: string
}

export interface AssistantReply {
  text: string
  links?: ChatLink[]
}

export interface AssistantAdapter {
  /** Shown in the chat window header, e.g. "Guide search" or "AI helper". */
  readonly id: string
  /** True only when a language model writes the answers. Changes the disclaimer the visitor sees. */
  readonly isAI: boolean
  reply(request: AssistantRequest, signal?: AbortSignal): Promise<AssistantReply>
}
