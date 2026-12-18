import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  id?: string
  intro?: ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  id,
  intro,
  align = 'left',
  tone = 'dark',
  className = '',
}: SectionHeadingProps) {
  const centered = align === 'center'
  return (
    <Reveal className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}>
      <p className={`eyebrow eyebrow-line ${tone === 'light' ? 'text-champagne-light' : ''}`}>{eyebrow}</p>
      <h2 id={id} className={`display-lg mt-6 ${tone === 'light' ? 'text-ivory' : ''}`}>
        {title}
      </h2>
      {intro && <p className={`lede mt-6 ${tone === 'light' ? 'text-ivory/70' : ''}`}>{intro}</p>}
    </Reveal>
  )
}
