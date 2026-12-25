import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'

import { GuideSpot } from '@/components/illustrations'
import { useContent } from '@/data'
import { useCopy, type Localized } from '@/i18n/lang'
import { cn } from '@/lib/utils'

const copy: Localized<{ show: string; all: string }> = {
  en: { show: 'Show all guides', all: 'See all guides' },
  es: { show: 'Mostrar las guías', all: 'Ver todas las guías' },
}

/**
 * The "Guides" menu item with a picture panel of every guide.
 * Opens on hover, or with the arrow button for keyboard and touch. Escape closes it.
 */
export function GuidesMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const t = useCopy(copy)
  const { journeys } = useContent()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(closeTimer.current), [])

  const hoverOpen = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(closeTimer.current)
    setOpen(true)
  }
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    closeTimer.current = setTimeout(() => setOpen(false), 160)
  }

  return (
    <div
      className="relative flex items-center"
      onPointerEnter={hoverOpen}
      onPointerLeave={hoverClose}
      onClick={(e) => {
        if ((e.target as Element).closest('a')) setOpen(false)
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || !open) return
        setOpen(false)
        buttonRef.current?.focus()
      }}
    >
      {children}
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="guides-menu"
        aria-label={t.show}
        // A mouse has already opened it by hovering, so a click should not close it again.
        onClick={(e) => setOpen((e.nativeEvent as PointerEvent).pointerType === 'mouse' ? true : !open)}
        className="-ml-2 grid size-9 cursor-pointer place-items-center rounded-full text-ink"
      >
        <ChevronDown aria-hidden="true" className={cn('size-4 transition-transform duration-200', open && 'rotate-180')} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="guides-menu"
            className="absolute left-1/2 top-full z-50 w-[44rem] pt-4"
            initial={{ opacity: 0, y: -8, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -8, x: '-50%' }}
            transition={{ duration: 0.18 }}
          >
            <div className="rounded-[28px] border border-border bg-card p-4 shadow-[0_24px_60px_-20px_rgb(18_52_59/0.35)]">
              <ul className="grid grid-cols-2 gap-1">
                {journeys.map((j) => (
                  <li key={j.slug}>
                    <Link to={`/guides/${j.slug}`} className="group flex items-center gap-3 rounded-2xl p-2.5 transition-colors hover:bg-secondary">
                      <GuideSpot slug={j.slug} className="size-14 shrink-0 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" />
                      <span className="font-semibold leading-snug text-ink">{j.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex gap-6 border-t border-border px-3 pt-4 font-semibold text-ink">
                <Link to="/guides" className="inline-flex items-center gap-1.5 hover:underline">
                  {t.all} <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
