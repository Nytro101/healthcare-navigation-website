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
    <footer className="mt-16 print:hidden">
      <div aria-hidden="true" className="lattice" />
      <Container className="grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1.4fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-muted-foreground">{t.footer.about}</p>
          <p className="mt-3 text-muted-foreground">
            {hasContactEmail ? (
              <>
                {t.footer.email}:{' '}
                <a className="font-semibold text-ink underline" href={`mailto:${site.contactEmail}`}>
                  {site.contactEmail}
                </a>
              </>
            ) : (
              t.footer.emailSoon
            )}
          </p>
        </div>
        <nav aria-label={t.footer.pages}>
          <h2 className="text-xl">{t.footer.pages}</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 md:grid-cols-1">
            {[{ to: '/', key: 'home' as const }, ...navItems, { to: '/contact', key: 'contact' as const }].map((item) => (
              <li key={item.to}>
                <Link className="text-ink underline decoration-shadow-line underline-offset-4 hover:decoration-ink" to={item.to}>
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-5">
          <div>
            <h2 className="text-xl">{t.footer.privacy}</h2>
            <p className="mt-2 text-muted-foreground">{t.footer.privacyText}</p>
          </div>
          <div>
            <h2 className="text-xl">{t.footer.translation}</h2>
            <p className="mt-2 text-muted-foreground">{t.footer.translationText}</p>
          </div>
        </div>
      </Container>
      <div className="border-t border-border">
        <Container className="flex flex-col gap-1 py-5 text-[0.9rem] text-muted-foreground sm:flex-row sm:justify-between">
          <span>
            © {year} {site.name}. {t.footer.rights}
          </span>
          <span>{t.footer.notAdvice}</span>
        </Container>
      </div>
    </footer>
  )
}
