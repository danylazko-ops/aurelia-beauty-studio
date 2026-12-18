import { brand } from '../../content/site'

type LogoProps = { tone?: 'dark' | 'light'; className?: string }

/** Typographic wordmark: AURELIA with a small descriptor line. */
export function Logo({ tone = 'dark', className = '' }: LogoProps) {
  const color = tone === 'light' ? 'text-ivory' : 'text-espresso'
  return (
    <span className={`inline-flex flex-col items-start leading-none ${color} ${className}`}>
      <span className="font-serif text-[1.7rem] font-normal tracking-[0.34em] md:text-[1.9rem]">AURELIA</span>{' '}
      <span className="mt-1 flex w-full items-center gap-2 text-[0.52rem] font-medium tracking-[0.42em] uppercase opacity-70">
        <span className="h-px flex-1 bg-current opacity-50" aria-hidden="true" />
        {brand.descriptor}
        <span className="h-px flex-1 bg-current opacity-50" aria-hidden="true" />
      </span>
    </span>
  )
}
