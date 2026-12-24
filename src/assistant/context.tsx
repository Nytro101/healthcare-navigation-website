/* oxlint-disable react/only-export-components -- context file: the provider and its hook belong together. */
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

/** Lets any button on the site open the chat helper, optionally with a question ready to send. */
const AssistantContext = createContext<{
  isOpen: boolean
  draft: string
  open: (draft?: string) => void
  close: () => void
} | null>(null)

export function AssistantProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const open = useCallback((d = '') => {
    setDraft(d)
    setOpen(true)
  }, [])
  const close = useCallback(() => setOpen(false), [])
  const value = useMemo(() => ({ isOpen, draft, open, close }), [isOpen, draft, open, close])
  return <AssistantContext.Provider value={value}>{children}</AssistantContext.Provider>
}

export function useAssistant() {
  const ctx = useContext(AssistantContext)
  if (!ctx) throw new Error('useAssistant must be used inside <AssistantProvider>')
  return ctx
}
