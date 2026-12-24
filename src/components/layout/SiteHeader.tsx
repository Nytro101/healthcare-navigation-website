import { useState } from 'react'
import { Menu, Search } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useCopy } from '@/i18n/lang'
import { ui } from '@/i18n/ui'
import { cn } from '@/lib/utils'
import { CommandMenu } from './CommandMenu'
import { LanguageToggle } from './LanguageToggle'
import { Logo } from './Logo'
import { navItems } from './nav'

/** Nav links are underlined like Health Decoded's; the current page gets a thick ink underline. */
const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'rounded-sm py-1 text-[0.98rem] font-semibold text-ink underline decoration-[1.5px] underline-offset-[6px] transition-colors',
    isActive ? 'decoration-ink decoration-[3px]' : 'decoration-shadow-line hover:decoration-ink',
  )

export function SiteHeader() {
  const [searchOpen, setSearchOpen] = useState(false)
  const t = useCopy(ui)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-[#faf5ee]/95 backdrop-blur-sm print:hidden">
      <div className="mx-auto flex h-[4.5rem] max-w-[1440px] items-center justify-between gap-4 px-[clamp(1.25rem,4vw,3.5rem)]">
        <Logo />

        <nav aria-label={t.menu} className="hidden items-center gap-6 xl:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {t.nav[item.key]}
            </NavLink>
          ))}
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
            className="hidden min-h-11 items-center rounded-2xl bg-ink px-5 text-[0.98rem] font-semibold text-card shadow-[0_3px_0_#1f1612] hover:-translate-y-px xl:inline-flex"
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
      <CommandMenu open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  )
}
