import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 text-sm font-bold [&_svg]:size-4',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-ink text-white',
        secondary: 'border-transparent bg-signage text-ink',
        outline: 'border-input text-foreground',
        success: 'border-transparent bg-[#e1e8d8] text-[#24472c]',
        warning: 'border-transparent bg-[#f3e6bd] text-[#5c3d00]',
        info: 'border-transparent bg-[#dde3ea] text-[#1d3d60]',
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
