import { useEffect, useMemo, useState, type KeyboardEvent } from 'react'
import { BookOpen, CornerDownLeft, FileText, Languages, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { useContent } from '@/data'
import { useCopy } from '@/i18n/lang'
import { ui } from '@/i18n/ui'
import { cn } from '@/lib/utils'
import { navItems } from './nav'

interface Item {
  id: string
  label: string
  hint: string
  to: string
  group: 'Guides' | 'Pages' | 'Words'
}

const icons = { Guides: BookOpen, Pages: FileText, Words: Languages }

/** Search box that opens with the header button or Ctrl/⌘ + K. Arrow keys move, Enter opens. */
export function CommandMenu({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const navigate = useNavigate()
  const { journeys, glossary } = useContent()
  const t = useCopy(ui)
  const groupLabel = { Guides: t.search_.guides, Pages: t.search_.pages, Words: t.search_.words }

  /** Everything the search can find, in the current language. Add new kinds of content here. */
  const items = useMemo<Item[]>(
    () => [
      ...journeys.map((j) => ({ id: `g-${j.slug}`, label: j.title, hint: j.summary, to: `/guides/${j.slug}`, group: 'Guides' as const })),
      ...[{ to: '/', key: 'home' as const }, ...navItems, { to: '/contact', key: 'contact' as const }].map((p) => ({
        id: `p-${p.to}`,
        label: t.nav[p.key],
        hint: t.search_.pages,
        to: p.to,
        group: 'Pages' as const,
      })),
      ...glossary.map((g) => ({ id: `t-${g.id}`, label: g.term, hint: g.definition, to: `/guides?term=${g.id}`, group: 'Words' as const })),
    ],
    [journeys, glossary, t],
  )
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  useEffect(() => {
    function onKey(e: globalThis.KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onOpenChange])

  const results = useMemo(() => {
    const fold = (v: string) => v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    const q = fold(query.trim())
    if (!q) return items.filter((i) => i.group !== 'Words')
    return items.filter((i) => fold(`${i.label} ${i.hint}`).includes(q)).slice(0, 12)
  }, [query, items])

  function go(item: Item | undefined) {
    if (!item) return
    onOpenChange(false)
    setQuery('')
    navigate(item.to)
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const next = (active + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % Math.max(results.length, 1)
      setActive(next)
      document.getElementById(`cmd-${results[next]?.id}`)?.scrollIntoView({ block: 'nearest' })
    } else if (e.key === 'Enter') {
      e.preventDefault()
      go(results[active])
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent aria-describedby="cmd-help">
        <DialogTitle className="sr-only">{t.search}</DialogTitle>
        <div className="flex items-center gap-3 border-b px-5">
          <Search aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-list"
            aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
            aria-label={t.search_.placeholder}
            placeholder={t.search_.placeholder}
            className="min-h-16 w-full bg-transparent text-lg outline-none placeholder:text-muted-foreground"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
            }}
            onKeyDown={onKeyDown}
          />
        </div>
        <ul id="cmd-list" role="listbox" aria-label={t.search} className="max-h-[52vh] overflow-y-auto p-2">
          {results.map((item, i) => {
            const Icon = icons[item.group]
            return (
              <li
                key={item.id}
                id={`cmd-${item.id}`}
                role="option"
                aria-selected={i === active}
                onPointerMove={() => setActive(i)}
                onClick={() => go(item)}
                className={cn('flex cursor-pointer items-center gap-4 rounded-2xl px-3 py-3', i === active ? 'bg-secondary' : '')}
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-terracotta-soft text-terracotta-text">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-ink">{item.label}</span>
                  <span className="sr-only">{groupLabel[item.group]}: </span>
                  <span className="block truncate text-base text-muted-foreground">{item.hint}</span>
                </span>
                {i === active && <CornerDownLeft aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />}
              </li>
            )
          })}
          {results.length === 0 && <li className="px-4 py-8 text-center text-lg text-muted-foreground">{t.search_.none}</li>}
        </ul>
        <DialogDescription id="cmd-help" className="border-t bg-secondary px-5 py-3 text-[0.875rem] text-muted-foreground">
          {t.search_.hint}
        </DialogDescription>
      </DialogContent>
    </Dialog>
  )
}
