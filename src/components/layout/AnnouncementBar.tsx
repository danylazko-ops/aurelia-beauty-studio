import { useState } from 'react'
import { announcement } from '../../content/site'
import { CloseIcon, SparkIcon } from '../ui/Icons'

export function AnnouncementBar() {
  const [open, setOpen] = useState(true)
  if (!open) return null

  return (
    <div className="relative bg-espresso text-ivory" role="region" aria-label="Announcement">
      <div className="mx-auto flex max-w-[90rem] items-center justify-center gap-3 px-12 py-2.5 text-center text-[0.72rem] tracking-[0.08em] sm:text-[0.78rem]">
        <SparkIcon className="hidden h-2.5 w-2.5 shrink-0 text-champagne sm:block" />
        <p>
          <span className="text-ivory/85">{announcement.message}</span>{' '}
          <a
            href={announcement.href}
            className="ml-1 font-medium whitespace-nowrap text-champagne-light underline decoration-champagne/50 underline-offset-4 transition-colors hover:text-ivory"
          >
            {announcement.linkLabel}
          </a>
        </p>
      </div>
      <button
        type="button"
        onClick={() => setOpen(false)}
        className="absolute top-1/2 right-3 grid h-8 w-8 -translate-y-1/2 place-items-center text-ivory/60 transition-colors hover:text-ivory"
        aria-label="Dismiss announcement"
      >
        <CloseIcon className="h-3 w-3" />
      </button>
    </div>
  )
}
