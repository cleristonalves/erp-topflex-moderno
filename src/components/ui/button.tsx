import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-gradient-to-br from-accent to-accent/70 text-primary-foreground shadow-[0_10px_26px_rgba(32,214,199,0.22)] hover:shadow-[0_12px_30px_rgba(32,214,199,0.3)]',
        primary:
          'bg-gradient-to-br from-accent to-accent/70 text-primary-foreground shadow-[0_10px_26px_rgba(32,214,199,0.22)] hover:shadow-[0_12px_30px_rgba(32,214,199,0.3)]',
        secondary: 'bg-card/70 text-foreground hover:bg-accent/10',
        ghost: 'text-foreground/80 hover:bg-white/5 hover:text-foreground',
        outline:
          'border border-border/30 text-foreground/90 hover:border-accent/40 hover:bg-accent/10',
        text: 'text-accent hover:text-foreground',
        destructive:
          'bg-destructive text-destructive-foreground shadow-[0_10px_26px_rgba(248,113,113,0.25)] hover:bg-destructive/90',
        link: 'text-accent underline-offset-4 hover:underline',
      },
      size: {
        default: 'px-3 py-1.5 text-sm',
        md: 'px-3 py-1.5 text-sm',
        sm: 'px-2.5 py-1 text-xs',
        lg: 'px-4 py-2 text-sm',
        icon: 'h-9 w-9 rounded-lg',
      },
    },
    defaultVariants: {
      variant: 'secondary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, type, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    const resolvedType = asChild ? type : type ?? 'button';

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        type={resolvedType}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
