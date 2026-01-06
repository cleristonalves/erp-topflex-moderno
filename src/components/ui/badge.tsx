import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2 py-0.5 text-[0.65rem] font-semibold',
  {
    variants: {
      variant: {
        default: 'bg-secondary/60 text-foreground/80',
        neutral: 'bg-secondary/60 text-foreground/80',
        accent: 'bg-accent/15 text-accent',
        warning: 'bg-amber-400/15 text-amber-400',
        danger: 'bg-destructive/15 text-destructive',
        secondary: 'bg-secondary/60 text-foreground/80',
        destructive: 'bg-destructive/15 text-destructive',
        outline: 'border border-border/30 text-foreground/80',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
