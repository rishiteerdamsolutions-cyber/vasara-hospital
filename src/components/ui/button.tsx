import { forwardRef, type ButtonHTMLAttributes } from 'react';

import { cn } from '@/lib/cn';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'md' | 'lg' | 'sm';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-primary-foreground shadow-soft hover:bg-primary/90 focus-visible:ring-primary/30',
  secondary:
    'bg-accent text-accent-foreground shadow-soft hover:bg-accent/90 focus-visible:ring-accent/30',
  outline:
    'border border-border bg-white text-foreground hover:border-primary/25 hover:bg-surface focus-visible:ring-primary/20',
  ghost:
    'bg-transparent text-foreground hover:bg-muted hover:text-foreground focus-visible:ring-primary/20',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-12 px-3 text-sm',
  md: 'min-h-12 px-4 text-sm md:text-[15px]',
  lg: 'min-h-14 px-6 text-base',
};

export function buttonStyles({
  variant = 'primary',
  size = 'md',
  className,
}: Pick<ButtonProps, 'variant' | 'size' | 'className'> = {}) {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-2xl font-medium tracking-relaxed transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50',
    variantClasses[variant],
    sizeClasses[size],
    className,
  );
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = 'primary', size = 'md', type = 'button', ...props },
  ref,
) {
  return (
    <button ref={ref} type={type} className={buttonStyles({ variant, size, className })} {...props} />
  );
});
