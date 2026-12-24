import { Languages } from 'lucide-react'

import { useLang } from '@/i18n/lang'
import { ui } from '@/i18n/ui'
import { cn } from '@/lib/utils'

/** One button that switches between English and Spanish. The label is written in the language it switches to. */
export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLang()
  const t = ui[lang]
  const next = lang === 'en' ? 'es' : 'en'
  return (
    <button
      type="button"
      lang={next}
      onClick={() => setLang(next)}
      aria-label={t.switchToLabel}
      className={cn(
        'flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-[1.5px] border-ink/30 bg-card px-3.5 text-[0.95rem] font-semibold text-ink hover:border-ink',
        className,
      )}
    >
      <Languages aria-hidden="true" className="size-[1.1rem]" />
      {t.switchTo}
    </button>
  )
}
