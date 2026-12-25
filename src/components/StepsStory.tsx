import { useRef, useState, type ComponentType } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'

import { cn } from '@/lib/utils'

export interface StoryStep {
  title: string
  line: string
  Art: ComponentType<{ className?: string }>
}

const stageBg = ['#f2b134', '#ef7d5a', '#2e8b84', '#12343b']

/**
 * "How it works" as a scroll story: the picture stays put and changes while the steps move past,
 * and a path fills in beside them. On phones each step simply carries its own picture.
 */
export function StepsStory({ steps }: { steps: StoryStep[] }) {
  const [active, setActive] = useState(0)
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 55%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 })
  const Art = steps[active].Art

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
      <div aria-hidden="true" className="hidden lg:block print:hidden">
        <motion.div
          className="sticky top-28 grid h-[min(calc(100svh-9rem),38rem)] place-items-center overflow-hidden rounded-[40px]"
          initial={false}
          animate={{ backgroundColor: stageBg[active] }}
          transition={{ duration: 0.5 }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 90, rotate: 5 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: -90, rotate: -5 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Art className="size-[min(22rem,28vw)]" />
            </motion.div>
          </AnimatePresence>
          <span className="absolute bottom-6 flex gap-2">
            {steps.map((s, i) => (
              <span key={s.title} className={cn('h-2.5 rounded-full bg-card transition-[width] duration-300', i === active ? 'w-9' : 'w-2.5')} />
            ))}
          </span>
        </motion.div>
      </div>

      <ol ref={listRef} className="relative">
        <span aria-hidden="true" className="absolute bottom-8 left-[1.4rem] top-8 w-1 rounded-full bg-shadow-line print:hidden" />
        <motion.span
          aria-hidden="true"
          className="absolute bottom-8 left-[1.4rem] top-8 w-1 origin-top rounded-full bg-sage print:hidden"
          style={{ scaleY: progress }}
        />
        {steps.map((step, i) => (
          <motion.li
            key={step.title}
            className="relative flex gap-6 py-6 lg:min-h-[54vh] lg:items-center lg:gap-8 print:min-h-0"
            onViewportEnter={() => setActive(i)}
            viewport={{ margin: '-45% 0px -45% 0px' }}
          >
            <span
              className={cn(
                'z-10 grid size-12 shrink-0 place-items-center rounded-full border-4 border-background font-serif text-xl font-bold transition-colors duration-300',
                i <= active ? 'bg-terracotta text-ink' : 'bg-secondary text-ink',
              )}
            >
              {i + 1}
            </span>
            <div>
              <step.Art className="mb-4 size-28 lg:hidden" />
              <h3 className="text-[clamp(1.8rem,3.6vw,3.2rem)] leading-[1.05]">{step.title}</h3>
              <p className="mt-3 max-w-md text-xl text-muted-foreground">{step.line}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}
