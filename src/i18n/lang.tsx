/* oxlint-disable react/only-export-components -- context file: the provider and its hook belong together. */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

/**
 * Languages the site is available in. To add one:
 *  1. Add its code here and a label in `languageNames`.
 *  2. Add a block for it in every `{ en, es }` copy object (TypeScript lists each one you missed).
 *  3. Add translated content files under `src/data/<code>/` and register them in `src/data/index.ts`.
 */
export const languages = ['en', 'es'] as const
export type Lang = (typeof languages)[number]

export const languageNames: Record<Lang, string> = { en: 'English', es: 'Español' }

/** Copy that exists in every language. `es` must have exactly the same shape as `en`. */
export type Localized<T> = Record<Lang, T>

const STORAGE_KEY = 'carepath-lang'

function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (fromUrl === 'en' || fromUrl === 'es') return fromUrl
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'es') return saved
  } catch {
    // Storage can be blocked (private mode). Fall through to the browser setting.
  }
  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en'
}

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void } | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(STORAGE_KEY, l)
    } catch {
      // Not saved; the choice still applies for this visit.
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>')
  return ctx
}

/** Pick the current language's version of a `{ en, es }` copy object. */
export function useCopy<T>(copy: Localized<T>): T {
  return copy[useLang().lang]
}
