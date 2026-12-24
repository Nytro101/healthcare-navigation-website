import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 text-center rounded-2xl font-semibold transition-[transform,background-color,box-shadow] disabled:pointer-events-none disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0 cursor-pointer active:translate-y-px',
  {
    variants: {
      variant: {
        /** Dark brown with a pressed-edge shadow, like Health Decoded's main buttons. */
        default: 'bg-ink text-card shadow-[0_3px_0_#1f1612] hover:-translate-y-px hover:bg-[#4a3a33]',
        signal: 'bg-terracotta text-card shadow-[0_3px_0_#8a4a38] hover:-translate-y-px',
        outline: 'border-[1.5px] border-ink bg-card text-ink shadow-[0_3px_0_var(--shadow-line)] hover:-translate-y-px hover:bg-secondary',
        'outline-light': 'border-[1.5px] border-card bg-transparent text-card hover:bg-card hover:text-ink',
        secondary: 'bg-secondary text-ink hover:bg-[#e6dccd]',
        ghost: 'text-ink hover:bg-secondary',
        link: 'text-ink underline underline-offset-4 decoration-terracotta decoration-2 hover:decoration-ink',
      },
      size: {
        default: 'min-h-12 px-5 py-2.5 text-base',
        sm: 'min-h-10 px-4 text-[0.95rem]',
        lg: 'min-h-14 px-7 py-3 text-lg',
        icon: 'size-12',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Render the child element (e.g. a <Link>) with button styles instead of a <button>. */
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
  },
)
Button.displayName = 'Button'

// oxlint-disable-next-line react/only-export-components -- shadcn convention: variants are shared with other components
export { Button, buttonVariants }
