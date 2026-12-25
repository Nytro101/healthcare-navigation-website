import { useEffect, useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, Search } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'

import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useCopy } from '@/i18n/lang'
import { ui } from '@/i18n/ui'
import { cn } from '@/lib/utils'
import { CommandMenu } from './CommandMenu'
import { GuidesMenu } from './GuidesMenu'
import { LanguageToggle } from './LanguageToggle'
import { Logo } from './Logo'
import { navItems } from './nav'
import { onOpenSearch } from './search'

export function SiteHeader() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const { pathname } = useLocation()
  const { scrollY, scrollYProgress } = useScroll()
  const t = useCopy(ui)

  useEffect(() => onOpenSearch(() => setSearchOpen(true)), [])

  // Slide away while reading down the page, come back on the first scroll up.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const before = scrollY.getPrevious() ?? 0
    if (Math.abs(y - before) < 4) return
    setHidden(y > before && y > 240)
  })

  const current = navItems.find((item) => pathname.startsWith(item.to))?.to ?? null
  const marked = hovered ?? current

  return (
    <header
      onFocus={() => setHidden(false)}
      className={cn(
        'sticky top-0 z-40 bg-background/95 backdrop-blur-sm transition-transform duration-300 print:hidden',
        hidden && '-translate-y-full',
      )}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[1440px] items-center justify-between gap-4 px-[clamp(1.25rem,4vw,3.5rem)]">
        <Logo />

        <nav aria-label={t.menu} className="hidden items-center gap-1 xl:flex" onPointerLeave={() => setHovered(null)}>
          {navItems.map((item) => {
            // The marigold pill glides to the link under the pointer, then back to the current page.
            const link = (
              <NavLink
                key={item.to}
                to={item.to}
                onPointerEnter={() => setHovered(item.to)}
                className="relative rounded-full px-4 py-2 text-[0.98rem] font-semibold text-ink"
              >
                {marked === item.to && (
                  <motion.span
                    layoutId="nav-pill"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-terracotta"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{t.nav[item.key]}</span>
              </NavLink>
            )
            return item.key === 'guides' ? <GuidesMenu key={item.to}>{link}</GuidesMenu> : link
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle className="hidden sm:flex" />
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={t.search}
            className="grid size-11 cursor-pointer place-items-center rounded-full border-[1.5px] border-ink/30 bg-card text-ink hover:border-ink"
          >
            <Search aria-hidden="true" className="size-5" />
          </button>
          <Link
            to="/contact"
            className="hidden min-h-11 items-center rounded-full bg-ink px-5 text-[0.98rem] font-semibold text-card hover:bg-[#1d4851] xl:inline-flex"
          >
            {t.contactUs}
          </Link>

          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label={t.openMenu}
                className="grid size-11 cursor-pointer place-items-center rounded-full text-ink hover:bg-secondary xl:hidden"
              >
                <Menu aria-hidden="true" className="size-7" />
              </button>
            </SheetTrigger>
            <SheetContent>
              <SheetTitle className="font-serif text-2xl">{t.menu}</SheetTitle>
              <SheetDescription className="sr-only">{t.menu}</SheetDescription>
              <nav aria-label={t.menu} className="mt-2 flex flex-col gap-1">
                {[{ to: '/', key: 'home' as const }, ...navItems, { to: '/contact', key: 'contact' as const }].map((item) => (
                  <SheetClose asChild key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        cn('rounded-2xl px-4 py-3 text-xl font-semibold text-ink hover:bg-secondary', isActive && 'bg-secondary')
                      }
                    >
                      {t.nav[item.key]}
                    </NavLink>
                  </SheetClose>
                ))}
              </nav>
              <LanguageToggle className="mt-4 self-start" />
            </SheetContent>
          </Sheet>
        </div>
      </div>
      {/* How far down the page you are */}
      <motion.div aria-hidden="true" className="h-[3px] origin-left bg-sage" style={{ scaleX: scrollYProgress }} />
      <CommandMenu open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  )
}
