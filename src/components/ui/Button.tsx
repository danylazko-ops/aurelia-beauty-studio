import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { ArrowIcon } from './Icons'

type Variant = 'solid' | 'outline' | 'light' | 'outline-light' | 'champagne'
type Size = 'md' | 'sm'

const base =
  'group/btn relative inline-flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap font-sans font-medium uppercase tracking-[0.22em] transition-colors duration-500 ease-[var(--ease-luxe)] disabled:cursor-not-allowed disabled:opacity-60'

const sizes: Record<Size, string> = {
  md: 'px-8 py-[1.05rem] text-[0.7rem]',
  sm: 'px-5 py-3 text-[0.65rem]',
}

const variants: Record<Variant, string> = {
  solid: 'bg-espresso text-ivory hover:bg-cocoa',
  outline: 'border border-espresso/80 text-espresso hover:bg-espresso hover:text-ivory',
  light: 'bg-ivory text-espresso hover:bg-champagne-light',
  'outline-light': 'border border-ivory/50 text-ivory hover:border-ivory hover:bg-ivory hover:text-espresso',
  champagne: 'bg-champagne text-espresso hover:bg-champagne-light',
}

type CommonProps = {
  variant?: Variant
  size?: Size
  arrow?: boolean
  children: ReactNode
  className?: string
}

function Inner({ children, arrow }: { children: ReactNode; arrow?: boolean }) {
  return (
    <>
      <span className="relative">{children}</span>
      {arrow && (
        <ArrowIcon className="relative h-3 w-4 transition-transform duration-500 ease-[var(--ease-luxe)] group-hover/btn:translate-x-1" />
      )}
    </>
  )
}

export function ButtonLink({
  variant = 'solid',
  size = 'md',
  arrow,
  children,
  className = '',
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest}>
      <Inner arrow={arrow}>{children}</Inner>
    </a>
  )
}

export function Button({
  variant = 'solid',
  size = 'md',
  arrow,
  children,
  className = '',
  type = 'button',
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest}>
      <Inner arrow={arrow}>{children}</Inner>
    </button>
  )
}
