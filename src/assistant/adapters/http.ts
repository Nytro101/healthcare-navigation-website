import type { AssistantAdapter, AssistantReply } from '../types'

/**
 * Connects the chat to a backend you host (for example a serverless function that calls
 * an AI model with `systemPrompt.ts`). The API key lives ONLY on that server, never here.
 *
 * Request  (POST, JSON): { messages: [{ role, text }], lang: "en" | "es", page: "/guides/referral" }
 * Response (JSON):       { reply: string, links?: [{ label: string, to: "/guides/..." }] }
 *
 * The server must: repeat the safety checks in `safety.ts`, rate-limit requests, refuse to
 * store messages, and only return links that start with "/".
 */
export function httpAdapter(endpoint: string, { timeoutMs = 20000 } = {}): AssistantAdapter {
  return {
    id: 'ai-helper',
    isAI: true,
    async reply(request, signal) {
      const timeout = AbortSignal.timeout(timeoutMs)
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
        signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
      })
      if (!res.ok) throw new Error(`Assistant endpoint returned ${res.status}`)
      const data = (await res.json()) as { reply?: unknown; links?: unknown }
      if (typeof data.reply !== 'string') throw new Error('Assistant endpoint returned no reply')
      const links = Array.isArray(data.links)
        ? data.links.filter(
            (l): l is { label: string; to: string } =>
              typeof l?.label === 'string' && typeof l?.to === 'string' && l.to.startsWith('/') && !l.to.startsWith('//'),
          )
        : undefined
      const reply: AssistantReply = { text: data.reply.slice(0, 2000), links }
      return reply
    },
  }
}
