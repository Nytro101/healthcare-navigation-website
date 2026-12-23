import { Hospital, Languages, MonitorSmartphone, PhoneCall, ReceiptText, Route, type LucideIcon } from 'lucide-react'

/**
 * Each guide gets a "route colour" and icon, like a transit line.
 * `text` is the colour to use for the icon on top of `color` (checked for contrast).
 * New guides fall back to `defaultRoute`.
 */
export const routes: Record<string, { color: string; text: string; icon: LucideIcon }> = {
  referral: { color: '#8c2a1b', text: '#ffffff', icon: Route },
  'medical-bill': { color: '#8c2a1b', text: '#ffffff', icon: ReceiptText },
  interpreter: { color: '#8c2a1b', text: '#ffffff', icon: Languages },
  'where-to-go': { color: '#8c2a1b', text: '#ffffff', icon: Hospital },
  'talking-with-staff': { color: '#8c2a1b', text: '#ffffff', icon: PhoneCall },
  'patient-portal': { color: '#8c2a1b', text: '#ffffff', icon: MonitorSmartphone },
}

export const defaultRoute = { color: '#8c2a1b', text: '#ffffff', icon: Route }
