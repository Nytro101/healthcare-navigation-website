import { site } from '@/config/site'
import { httpAdapter } from './adapters/http'
import { localAdapter } from './adapters/local'
import type { AssistantAdapter } from './types'

/**
 * Picks the assistant brain from `site.assistant` in `src/config/site.ts`:
 *  - mode "local":  offline guide search (default, no AI, nothing leaves the browser)
 *  - mode "remote": your AI backend at `site.assistant.endpoint`
 */
export function getAdapter(): AssistantAdapter {
  const { mode, endpoint } = site.assistant
  if (mode === 'remote' && endpoint) return httpAdapter(endpoint)
  return localAdapter
}

export * from './types'
export { privacyReply, safetyReply } from './safety'
