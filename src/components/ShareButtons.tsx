import { useState } from 'react'
import { Check, Copy, Printer } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useCopy, type Localized } from '@/i18n/lang'

const copy: Localized<{ copy: string; copied: string; print: string }> = {
  en: { copy: 'Copy', copied: 'Copied. Paste it into a text or WhatsApp.', print: 'Print' },
  es: { copy: 'Copiar', copied: 'Copiado. Péguelo en un texto o WhatsApp.', print: 'Imprimir' },
}

export function CopyButton({ text, label }: { text: string; label?: string }) {
  const t = useCopy(copy)
  const [copied, setCopied] = useState(false)
  async function onCopy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Clipboard can be blocked on some older browsers; printing still works.
    }
  }
  return (
    <Button type="button" variant="outline" size="sm" onClick={onCopy} className="print:hidden">
      {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      <span aria-live="polite">{copied ? t.copied : (label ?? t.copy)}</span>
    </Button>
  )
}

export function PrintButton({ label }: { label?: string }) {
  const t = useCopy(copy)
  return (
    <Button type="button" variant="outline" size="sm" onClick={() => window.print()} className="print:hidden">
      <Printer aria-hidden="true" /> {label ?? t.print}
    </Button>
  )
}
