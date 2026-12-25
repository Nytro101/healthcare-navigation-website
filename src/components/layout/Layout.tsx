import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'

import { AssistantWidget } from '@/components/assistant/AssistantWidget'
import { useCopy } from '@/i18n/lang'
import { ui } from '@/i18n/ui'
import { EmergencyBar } from './EmergencyBar'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

export function Layout() {
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const firstRender = useRef(true)
  const t = useCopy(ui)

  // On page change: scroll to top and move keyboard/screen-reader focus to the new content.
  useEffect(() => {
    window.scrollTo(0, 0)
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <div className="flex min-h-svh flex-col">
      {/* Skip link uses a button because "#main" would be read as a page address by the router. */}
      <button
        type="button"
        onClick={() => mainRef.current?.focus()}
        className="sr-only z-50 rounded-2xl border-[1.5px] border-ink bg-card px-4 py-3 font-semibold focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80]"
      >
        {t.skip}
      </button>
      <EmergencyBar />
      <SiteHeader />
      <main id="main" ref={mainRef} tabIndex={-1} className="flex-1 outline-none">
        {/* A short fade so changing pages feels continuous. */}
        <motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          <Outlet />
        </motion.div>
      </main>
      <SiteFooter />
      <AssistantWidget />
    </div>
  )
}
