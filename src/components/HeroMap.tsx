import { motion, useReducedMotion } from 'framer-motion'

import { FamilyScene } from '@/components/illustrations'
import { cn } from '@/lib/utils'

/** The route from home to the visit. Shared by the line and the dot that travels along it. */
const ROUTE = 'M200 490 H420 Q460 490 460 450 V330 Q460 290 420 290 H180 Q140 290 140 250 V170 Q140 130 180 130 H404'

const streets = 'M0 70 H560 M0 210 H560 M0 380 H560 M70 0 V600 M230 0 V600 M360 0 V600 M510 0 V600'

/** Where each label sits on the map, and when the route reaches it (seconds). */
const stops = [
  { x: 460, y: 390, at: 0.9, chip: 'right-[3%] top-[52%] sm:top-[68%]' },
  { x: 262, y: 290, at: 1.5, chip: 'left-[33%] top-[36.5%]' },
  { x: 404, y: 130, at: 2.2, chip: 'right-[36%] top-[6%] sm:top-[9%]' },
]

/** Home page picture: a neighborhood map where the route draws itself from the family to the visit. */
export function HeroMap({ labels, className }: { labels: string[]; className?: string }) {
  const still = useReducedMotion()
  return (
    <div className={cn('relative aspect-[560/600] w-full overflow-hidden rounded-[36px] bg-[#1b464f]', className)}>
      <svg aria-hidden="true" viewBox="0 0 560 600" className="absolute inset-0 size-full" fill="none">
        <path d={streets} stroke="#255762" strokeWidth="16" />
        <path d="M-20 560 C120 470 60 330 190 250 S380 60 600 20" stroke="#2e8b84" strokeOpacity="0.45" strokeWidth="34" strokeLinecap="round" />
        <rect x="88" y="88" width="34" height="104" rx="10" fill="#2e8b84" fillOpacity="0.55" />
        <rect x="380" y="228" width="60" height="44" rx="10" fill="#2e8b84" fillOpacity="0.55" />
        <path d={ROUTE} stroke="#12343b" strokeWidth="18" strokeLinecap="round" />
        <motion.path
          d={ROUTE}
          stroke="#f2b134"
          strokeWidth="9"
          strokeLinecap="round"
          initial={still ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, delay: 0.3, ease: 'easeInOut' }}
        />
        {!still && <circle r="8" className="route-dot" style={{ offsetPath: `path("${ROUTE}")` }} fill="#ffffff" />}
        {stops.slice(0, 2).map((s) => (
          <circle key={s.at} cx={s.x} cy={s.y} r="12" fill="#ffffff" stroke="#12343b" strokeWidth="5" />
        ))}
        <path d="M404 142 C404 142 432 112 432 90 A28 28 0 0 0 376 90 C376 112 404 142 404 142 Z" fill="#ef7d5a" stroke="#12343b" strokeWidth="5" />
        <path d="M404 80 v20 M394 90 h20" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      </svg>

      <motion.div
        className="absolute bottom-[4%] left-[4%] w-[44%] rounded-[28px] sm:w-[52%] bg-sage-soft px-2 pt-3"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <FamilyScene className="w-full" />
      </motion.div>

      {labels.map((label, i) => (
        <motion.p
          key={i}
          className={cn(
            'absolute flex items-center gap-2 rounded-full bg-card py-1.5 pl-1.5 pr-3.5 text-[0.85rem] font-semibold text-ink sm:text-base',
            stops[i].chip,
          )}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 320, damping: 20, delay: still ? 0 : stops[i].at }}
        >
          <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-terracotta">
            {i + 2}
          </span>
          {label}
        </motion.p>
      ))}
    </div>
  )
}
