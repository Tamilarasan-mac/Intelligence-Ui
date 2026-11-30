import * as React from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
  variant?: 'default' | 'ghost' | 'outline' | 'accent'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  onClick?: () => void
}

const variants = {
  default: 'bg-ink text-canvas hover:bg-accent hover:text-white transition-colors',
  ghost:
    'bg-transparent text-ink hover:bg-surface-strong hover:text-ink transition-colors',
  outline:
    'border border-line-strong text-ink hover:bg-surface transition-colors',
  accent: 'bg-accent text-white hover:brightness-110 transition-colors',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export function Button({
  className,
  variant = 'default',
  size = 'md',
  href,
  onClick,
  ...props
}: ButtonProps) {
  const base = cn(
    'inline-flex items-center justify-center rounded-lg font-medium',
    'transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-canvas',
    'disabled:opacity-50 disabled:pointer-events-none',
    variants[variant],
    sizes[size],
    className,
  )

  if (href) {
    return (
      <a
        className={base}
        href={href}
        onClick={onClick}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      />
    )
  }

  return (
    <button
      className={base}
      type="button"
      onClick={onClick}
      {...props}
    />
  )
}
