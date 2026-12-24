/**
 * Hand-made flat illustrations in the Health Decoded family style: soft rounded
 * people, warm terracotta / sage / amber clothes, dark brown outlines on objects.
 * All are decorative (aria-hidden); the text next to them carries the meaning.
 */
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

const C = {
  ink: '#3d2f29',
  cream: '#fffaf3',
  shadow: '#e8dfd2',
  terracotta: '#b96c55',
  sage: '#6f947a',
  amber: '#d9a25f',
  blush: '#f1e0d6',
  sageSoft: '#e3ebe1',
  amberSoft: '#f6e6cc',
  skin1: '#e2c2a2',
  skin2: '#c99a76',
  skin3: '#8d5f43',
  hair1: '#5b3f33',
  hair2: '#2f2420',
  hair3: '#7a5240',
}

function Svg({ viewBox, className, children }: { viewBox: string; className?: string; children: ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox={viewBox} className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {children}
    </svg>
  )
}

/** One standing person: a rounded body, a round head, a hair cap and a small smile. */
function Person({
  x,
  y = 0,
  s = 1,
  skin,
  hair,
  shirt,
  long = false,
}: {
  x: number
  y?: number
  s?: number
  skin: string
  hair: string
  shirt: string
  long?: boolean
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {long && <path d="M-34 -150 C-40 -110 -36 -86 -28 -70 L28 -70 C36 -86 40 -110 34 -150 Z" fill={hair} />}
      <path d="M-44 0 L-44 -58 C-44 -86 -28 -98 0 -98 C28 -98 44 -86 44 -58 L44 0 Z" fill={shirt} />
      <circle cx="0" cy="-128" r="34" fill={skin} />
      <path d="M-35 -130 C-36 -160 -16 -170 2 -169 C22 -168 38 -154 35 -128 C24 -140 6 -146 -12 -142 C-22 -140 -30 -136 -35 -130 Z" fill={hair} />
      <path d="M-14 -126 q4 -5 8 0 M6 -126 q4 -5 8 0" stroke={C.ink} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M-9 -112 q9 8 18 0" stroke={C.ink} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  )
}

/** Home page scene: a parent and child with a CarePath helper holding a phone. */
export function FamilyScene({ className }: { className?: string }) {
  return (
    <Svg viewBox="0 0 420 330" className={className}>
      <ellipse cx="210" cy="300" rx="170" ry="16" fill={C.shadow} />
      {/* Parent */}
      <Person x={132} y={298} skin={C.skin2} hair={C.hair2} shirt={C.terracotta} long />
      {/* Child, holding the parent's hand */}
      <Person x={214} y={298} s={0.66} skin={C.skin2} hair={C.hair1} shirt={C.amber} />
      <path d="M170 248 C182 262 196 262 200 252" stroke={C.skin2} strokeWidth="11" strokeLinecap="round" />
      {/* Helper with a phone */}
      <Person x={300} y={298} skin={C.skin1} hair={C.hair3} shirt={C.sage} />
      <path d="M268 236 C258 222 262 206 276 202" stroke={C.skin1} strokeWidth="11" strokeLinecap="round" />
      <rect x="268" y="178" width="22" height="36" rx="5" fill={C.ink} />
      <rect x="272" y="183" width="14" height="24" rx="2" fill={C.cream} />
      <path d="M275 190 h8 M275 195 h6 M275 200 h8" stroke={C.terracotta} strokeWidth="2" strokeLinecap="round" />
      {/* Speech bubble with a check */}
      <path d="M318 74 h62 a14 14 0 0 1 14 14 v30 a14 14 0 0 1 -14 14 h-38 l-14 14 v-14 h-10 a14 14 0 0 1 -14 -14 v-30 a14 14 0 0 1 14 -14 z" fill={C.cream} stroke={C.ink} strokeWidth="2.5" />
      <path d="M336 103 l10 10 l20 -20" stroke={C.sage} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Calendar card */}
      <g transform="translate(40 60) rotate(-6)">
        <rect width="70" height="64" rx="10" fill={C.cream} stroke={C.ink} strokeWidth="2.5" />
        <path d="M0 22 h70" stroke={C.ink} strokeWidth="2.5" />
        <rect x="2" y="2" width="66" height="19" rx="8" fill={C.terracotta} />
        <circle cx="47" cy="42" r="9" fill={C.amber} />
        <path d="M14 36 h14 M14 46 h10" stroke={C.ink} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </Svg>
  )
}

/** Friendly face used as the assistant's avatar. */
export function HelperFace({ className }: { className?: string }) {
  return (
    <Svg viewBox="0 0 80 80" className={className}>
      <circle cx="40" cy="40" r="40" fill={C.sageSoft} />
      <path d="M14 80 C14 62 26 54 40 54 C54 54 66 62 66 80 Z" fill={C.sage} />
      <circle cx="40" cy="34" r="17" fill={C.skin1} />
      <path d="M22 34 C20 18 32 12 41 12 C52 12 60 20 58 34 C52 26 42 23 33 25 C28 26 24 29 22 34 Z" fill={C.hair3} />
      <path d="M32 35 q3 -4 6 0 M43 35 q3 -4 6 0" stroke={C.ink} strokeWidth="2" strokeLinecap="round" />
      <path d="M35 42 q5 5 10 0" stroke={C.ink} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  )
}

/* ---------- Small spot illustrations (96 x 96) ---------- */

function Spot({ bg, className, children }: { bg: string; className?: string; children: ReactNode }) {
  return (
    <Svg viewBox="0 0 96 96" className={cn('size-20', className)}>
      <circle cx="48" cy="48" r="44" fill={bg} />
      {children}
    </Svg>
  )
}

const stroke = { stroke: C.ink, strokeWidth: 2.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

/** A note passed from one office to another. */
export function SpotReferral({ className }: { className?: string }) {
  return (
    <Spot bg={C.blush} className={className}>
      <path d="M22 30 h30 l8 8 v32 h-38 z" fill={C.cream} {...stroke} />
      <path d="M52 30 v8 h8" {...stroke} />
      <path d="M29 47 h20 M29 55 h14" {...stroke} />
      <path d="M62 60 c8 -2 12 -8 12 -16" stroke={C.terracotta} strokeWidth="3" strokeLinecap="round" />
      <path d="M69 46 l5 -4 l4 5" stroke={C.terracotta} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </Spot>
  )
}

/** A bill with a coin. */
export function SpotBill({ className }: { className?: string }) {
  return (
    <Spot bg={C.sageSoft} className={className}>
      <path d="M28 22 h34 v50 l-6 -4 l-5 4 l-6 -4 l-5 4 l-6 -4 l-6 4 z" fill={C.cream} {...stroke} />
      <path d="M35 34 h20 M35 42 h14 M35 50 h18" {...stroke} />
      <circle cx="66" cy="64" r="12" fill={C.amber} {...stroke} />
      <path d="M66 58 v12 M62.5 61 c0 -2 7 -2 7 0.5 c0 3 -7 2 -7 5 c0 2.5 7 2.5 7 0.5" stroke={C.ink} strokeWidth="2" strokeLinecap="round" />
    </Spot>
  )
}

/** Two speech bubbles, two languages. */
export function SpotInterpreter({ className }: { className?: string }) {
  return (
    <Spot bg={C.amberSoft} className={className}>
      <path d="M18 28 h32 a8 8 0 0 1 8 8 v14 a8 8 0 0 1 -8 8 h-18 l-8 8 v-8 h-6 a8 8 0 0 1 -8 -8 v-14 a8 8 0 0 1 8 -8 z" fill={C.cream} {...stroke} />
      <path d="M46 46 h28 a8 8 0 0 1 8 8 v12 a8 8 0 0 1 -8 8 h-4 v8 l-8 -8 h-16 a8 8 0 0 1 -8 -8 v-12 a8 8 0 0 1 8 -8 z" fill={C.terracotta} {...stroke} />
      <circle cx="28" cy="43" r="2.6" fill={C.ink} />
      <circle cx="36" cy="43" r="2.6" fill={C.ink} />
      <circle cx="44" cy="43" r="2.6" fill={C.ink} />
      <path d="M54 60 h18" stroke={C.cream} strokeWidth="3" strokeLinecap="round" />
    </Spot>
  )
}

/** A small clinic with a heart on it. */
export function SpotClinic({ className }: { className?: string }) {
  return (
    <Spot bg={C.sageSoft} className={className}>
      <path d="M22 72 v-30 l26 -18 l26 18 v30 z" fill={C.cream} {...stroke} />
      <rect x="41" y="54" width="14" height="18" rx="2" fill={C.sage} {...stroke} />
      <path d="M48 46 c-6 -6 -12 0 -6 5 l6 5 l6 -5 c6 -5 0 -11 -6 -5 z" fill={C.terracotta} stroke={C.ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M16 72 h64" {...stroke} />
    </Spot>
  )
}

/** A phone with sound waves. */
export function SpotPhone({ className }: { className?: string }) {
  return (
    <Spot bg={C.blush} className={className}>
      <rect x="32" y="20" width="30" height="56" rx="7" fill={C.ink} />
      <rect x="36" y="27" width="22" height="38" rx="3" fill={C.cream} />
      <path d="M41 36 h12 M41 43 h8 M41 50 h12" stroke={C.terracotta} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M68 36 c5 4 5 12 0 16 M74 31 c9 7 9 19 0 26" stroke={C.terracotta} strokeWidth="3" strokeLinecap="round" />
    </Spot>
  )
}

/** A screen with a padlock. */
export function SpotPortal({ className }: { className?: string }) {
  return (
    <Spot bg={C.amberSoft} className={className}>
      <rect x="18" y="26" width="60" height="40" rx="6" fill={C.cream} {...stroke} />
      <path d="M40 74 h16 M48 66 v8" {...stroke} />
      <rect x="40" y="42" width="16" height="14" rx="3" fill={C.sage} {...stroke} />
      <path d="M43 42 v-4 a5 5 0 0 1 10 0 v4" {...stroke} />
    </Spot>
  )
}

/** A calendar with a check: the appointment is booked. */
export function SpotCalendar({ className }: { className?: string }) {
  return (
    <Spot bg={C.sageSoft} className={className}>
      <rect x="22" y="26" width="52" height="46" rx="8" fill={C.cream} {...stroke} />
      <path d="M22 40 h52" {...stroke} />
      <path d="M34 20 v12 M62 20 v12" {...stroke} />
      <path d="M38 56 l7 7 l14 -14" stroke={C.sage} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </Spot>
  )
}

/** Two hands meeting: the visit happened. */
export function SpotHeart({ className }: { className?: string }) {
  return (
    <Spot bg={C.blush} className={className}>
      <path d="M48 72 c-22 -14 -30 -24 -30 -36 c0 -9 7 -15 15 -15 c6 0 11 3 15 9 c4 -6 9 -9 15 -9 c8 0 15 6 15 15 c0 12 -8 22 -30 36 z" fill={C.terracotta} {...stroke} />
      <path d="M36 42 l8 8 l16 -16" stroke={C.cream} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </Spot>
  )
}

/** A clipboard: for organizations. */
export function SpotClipboard({ className }: { className?: string }) {
  return (
    <Spot bg={C.amberSoft} className={className}>
      <rect x="26" y="22" width="44" height="54" rx="6" fill={C.cream} {...stroke} />
      <rect x="38" y="17" width="20" height="10" rx="3" fill={C.terracotta} {...stroke} />
      <path d="M34 40 l3 3 l6 -6 M48 40 h14 M34 52 l3 3 l6 -6 M48 52 h14 M34 64 h28" {...stroke} />
    </Spot>
  )
}

/** Raised hands: volunteering. */
export function SpotHands({ className }: { className?: string }) {
  return (
    <Spot bg={C.sageSoft} className={className}>
      <path d="M30 74 v-22 c0 -4 -6 -14 -6 -20 c0 -3 4 -4 6 -1 l6 10 v-16 c0 -4 6 -4 6 0 v14 v-18 c0 -4 6 -4 6 0 v18 v-14 c0 -4 6 -4 6 0 v28 c0 8 -4 13 -8 21 z" fill={C.skin1} {...stroke} />
      <circle cx="68" cy="30" r="8" fill={C.amber} {...stroke} />
      <path d="M62 50 c4 -2 10 -2 12 2" stroke={C.terracotta} strokeWidth="3" strokeLinecap="round" />
    </Spot>
  )
}

/** A small bus: getting to appointments. */
export function SpotBus({ className }: { className?: string }) {
  return (
    <Spot bg={C.blush} className={className}>
      <rect x="20" y="26" width="56" height="38" rx="9" fill={C.amber} {...stroke} />
      <rect x="27" y="33" width="18" height="12" rx="3" fill={C.cream} {...stroke} />
      <rect x="51" y="33" width="18" height="12" rx="3" fill={C.cream} {...stroke} />
      <path d="M20 54 h56" {...stroke} />
      <circle cx="33" cy="66" r="6" fill={C.ink} />
      <circle cx="63" cy="66" r="6" fill={C.ink} />
    </Spot>
  )
}

/** Map of guide slug to its spot illustration. */
const guideSpots: Record<string, (p: { className?: string }) => ReactNode> = {
  referral: SpotReferral,
  'medical-bill': SpotBill,
  interpreter: SpotInterpreter,
  'where-to-go': SpotClinic,
  'talking-with-staff': SpotPhone,
  'patient-portal': SpotPortal,
}

export function GuideSpot({ slug, className }: { slug: string; className?: string }) {
  const S = guideSpots[slug] ?? SpotReferral
  return <S className={className} />
}

/** Hand-drawn wavy vertical or horizontal rule. */
export function WavyLine({ className, vertical = false }: { className?: string; vertical?: boolean }) {
  return vertical ? (
    <svg aria-hidden="true" viewBox="0 0 20 400" preserveAspectRatio="none" className={className}>
      <path
        d="M10 0 C18 25 2 25 10 50 S18 75 10 100 S2 125 10 150 S18 175 10 200 S2 225 10 250 S18 275 10 300 S2 325 10 350 S18 375 10 400"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 400 20" preserveAspectRatio="none" className={className}>
      <path
        d="M0 10 C25 2 25 18 50 10 S75 2 100 10 S125 18 150 10 S175 2 200 10 S225 18 250 10 S275 2 300 10 S325 18 350 10 S375 2 400 10"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
