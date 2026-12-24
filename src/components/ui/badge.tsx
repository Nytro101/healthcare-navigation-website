import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-[0.875rem] font-semibold [&_svg]:size-4',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-ink text-card',
        secondary: 'border-transparent bg-secondary text-ink',
        outline: 'border-shadow-line bg-card text-ink',
        success: 'border-transparent bg-sage-soft text-[#35503d]',
        warning: 'border-transparent bg-amber-soft text-[#5c3d10]',
        info: 'border-transparent bg-terracotta-soft text-[#6e3526]',
        dark: 'border-white/25 bg-card/10 text-white',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

// oxlint-disable-next-line react/only-export-components -- shadcn convention: variants are shared with other components
export { Badge, badgeVariants }
