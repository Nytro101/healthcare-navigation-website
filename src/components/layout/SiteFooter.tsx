import { Link } from 'react-router-dom'

import { hasContactEmail, site } from '@/config/site'
import { useCopy } from '@/i18n/lang'
import { ui } from '@/i18n/ui'
import { Container } from '../section'
import { Logo } from './Logo'
import { navItems } from './nav'

const year = new Date().getFullYear()

export function SiteFooter() {
  const t = useCopy(ui)
  return (
    <footer className="mt-16 rounded-t-[32px] bg-ink text-card sm:rounded-t-[44px] print:hidden">
      <Container className="grid gap-10 pb-12 pt-16 md:grid-cols-[1.4fr_1fr_1.4fr]">
        <div>
          <Logo className="text-card" />
          <p className="mt-4 max-w-sm text-[#cfe0de]">{t.footer.about}</p>
          <p className="mt-3 text-[#cfe0de]">
            {hasContactEmail ? (
              <>
                {t.footer.email}:{' '}
                <a className="font-semibold text-card underline" href={`mailto:${site.contactEmail}`}>
                  {site.contactEmail}
                </a>
              </>
            ) : (
              t.footer.emailSoon
            )}
          </p>
        </div>
        <nav aria-label={t.footer.pages}>
          <h2 className="text-xl text-card">{t.footer.pages}</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 md:grid-cols-1">
            {[{ to: '/', key: 'home' as const }, ...navItems, { to: '/contact', key: 'contact' as const }].map((item) => (
              <li key={item.to}>
                <Link className="text-card underline decoration-card/35 underline-offset-4 transition-colors hover:decoration-terracotta" to={item.to}>
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-5">
          <div>
            <h2 className="text-xl text-card">{t.footer.privacy}</h2>
            <p className="mt-2 text-[#cfe0de]">{t.footer.privacyText}</p>
          </div>
          <div>
            <h2 className="text-xl text-card">{t.footer.translation}</h2>
            <p className="mt-2 text-[#cfe0de]">{t.footer.translationText}</p>
          </div>
        </div>
      </Container>
      <div className="border-t border-card/20 pb-16 sm:pb-20">
        <Container className="flex flex-col gap-1 py-5 text-[0.9rem] text-[#cfe0de] sm:flex-row sm:justify-between">
          <span>
            © {year} {site.name}. {t.footer.rights}
          </span>
          <span>{t.footer.notAdvice}</span>
        </Container>
      </div>
    </footer>
  )
}
