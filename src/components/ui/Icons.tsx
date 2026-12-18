import type { ReactNode, SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export const ArrowIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 12" aria-hidden="true" {...stroke} {...p}>
    <path d="M0.5 6h14.5M10 1l5 5-5 5" />
  </svg>
)

export const ArrowLeftIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 12" aria-hidden="true" {...stroke} {...p}>
    <path d="M15.5 6H1M6 1 1 6l5 5" />
  </svg>
)

export const PlusIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" {...stroke} {...p}>
    <path d="M8 1v14M1 8h14" />
  </svg>
)

export const CloseIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" {...stroke} {...p}>
    <path d="m2 2 12 12M14 2 2 14" />
  </svg>
)

export const CheckIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" {...stroke} {...p}>
    <path d="m2.5 8.5 3.5 3.5 7.5-8" />
  </svg>
)

export const AlertIcon = (p: IconProps) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" {...stroke} {...p}>
    <circle cx="8" cy="8" r="6.5" />
    <path d="M8 4.5v4M8 11v.5" />
  </svg>
)

export const PinIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke} {...p}>
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
)

export const PhoneIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke} {...p}>
    <path d="M5 3.5h3.2l1.6 4.2-2.1 1.4a11 11 0 0 0 5.2 5.2l1.4-2.1 4.2 1.6V17a2 2 0 0 1-2 2A15.5 15.5 0 0 1 3 5.5a2 2 0 0 1 2-2Z" />
  </svg>
)

export const MailIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke} {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="0.5" />
    <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
  </svg>
)

export const ClockIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
)

export const ExpandIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke} {...p}>
    <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
  </svg>
)

export const SparkIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...p}>
    <path d="M12 2c.4 4.8 2.2 8.6 10 10-7.8 1.4-9.6 5.2-10 10-.4-4.8-2.2-8.6-10-10 7.8-1.4 9.6-5.2 10-10Z" />
  </svg>
)

const socialPaths: Record<string, ReactNode> = {
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
    </>
  ),
  facebook: (
    <path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V9a.5.5 0 0 1 .5-.5Z" />
  ),
  pinterest: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M11 9.5c-.8 3.5-1.6 7.2-2.5 11M10.6 14.6c1.3 1.2 5.4.9 5.4-3.4 0-2.4-1.9-4.2-4.4-4.2-3 0-4.6 2.1-4.6 4 0 1 .4 2 1.2 2.4" />
    </>
  ),
  tiktok: (
    <path d="M14.5 3.5c.4 2.4 1.9 4 4.5 4.2v3.2a7.7 7.7 0 0 1-4.5-1.5v6.1a5.5 5.5 0 1 1-5.5-5.5c.3 0 .6 0 .9.1v3.3a2.3 2.3 0 1 0 1.4 2.1V3.5h3.2Z" />
  ),
}

export const SocialIcon = ({ name, ...p }: IconProps & { name: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke} {...p}>
    {socialPaths[name]}
  </svg>
)
