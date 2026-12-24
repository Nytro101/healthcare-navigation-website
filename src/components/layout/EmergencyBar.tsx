import { Phone } from 'lucide-react'

import { useCopy } from '@/i18n/lang'
import { ui } from '@/i18n/ui'

/** Always-visible emergency notice. Required on every page. */
export function EmergencyBar() {
  const t = useCopy(ui).emergency
  return (
    <div className="bg-ink text-card print:border print:border-black print:bg-white print:text-black">
      <p className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-4 gap-y-0.5 px-4 py-1.5 text-center text-[0.9rem]">
        <Phone aria-hidden="true" className="size-4 shrink-0" />
        <span>
          {t.medical}{' '}
          <a href="tel:911" className="font-bold underline underline-offset-2">
            911
          </a>
        </span>
        <span>
          {t.crisis}{' '}
          <a href="tel:988" className="font-bold underline underline-offset-2">
            988
          </a>
        </span>
      </p>
    </div>
  )
}
