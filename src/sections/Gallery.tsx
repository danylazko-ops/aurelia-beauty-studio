import { useCallback, useEffect, useRef, useState } from 'react'
import { gallery } from '../content/site'
import { imageSrc } from '../content/images'
import { ArrowIcon, ArrowLeftIcon, CloseIcon, ExpandIcon } from '../components/ui/Icons'
import { Picture } from '../components/ui/Picture'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

/* Editorial mosaic layout for seven images on a 4-column grid */
const tileClasses = ['col-span-2 row-span-2', 'row-span-2', '', '', '', 'col-span-2', '']

export function Gallery() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [index, setIndex] = useState<number | null>(null)

  const open = (i: number) => {
    setIndex(i)
    dialogRef.current?.showModal()
  }
  const close = useCallback(() => dialogRef.current?.close(), [])
  const step = useCallback(
    (dir: 1 | -1) => setIndex((cur) => (cur === null ? cur : (cur + dir + gallery.length) % gallery.length)),
    [],
  )

  // Arrow-key navigation inside the lightbox
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    dialog.addEventListener('keydown', onKey)
    return () => dialog.removeEventListener('keydown', onKey)
  }, [step])

  const onClose = () => {
    if (index !== null) triggerRefs.current[index]?.focus()
    setIndex(null)
  }

  const current = index !== null ? gallery[index] : null

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="bg-cream py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="gallery-title"
            eyebrow="Gallery"
            title={
              <>
                Inside the <em className="text-rose">studio</em>
              </>
            }
          />
          <Reveal delay={120}>
            <p className="max-w-xs text-[0.98rem] leading-relaxed text-taupe">
              Soft light, natural textures and quiet corners, designed to feel like a pause in your day.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid auto-rows-[44vw] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[15rem] md:mt-20 md:grid-cols-4 md:gap-4 lg:auto-rows-[17rem] xl:auto-rows-[19rem]">
          {gallery.map((image, i) => (
            <Reveal as="li" key={image.file} delay={(i % 4) * 80} className={tileClasses[i]}>
              <button
                ref={(el) => {
                  triggerRefs.current[i] = el
                }}
                type="button"
                onClick={() => open(i)}
                className="img-zoom group relative block h-full w-full overflow-hidden bg-sand"
                aria-label={`Open image: ${image.alt}`}
              >
                <Picture
                  image={image}
                  sizes={i === 0 || i === 5 ? '(min-width: 768px) 46vw, 92vw' : '(min-width: 768px) 23vw, 46vw'}
                />
                <span className="absolute inset-0 bg-espresso/0 transition-colors duration-500 group-hover:bg-espresso/25" />
                <span className="absolute right-4 bottom-4 grid h-10 w-10 scale-90 place-items-center bg-ivory text-espresso opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
                  <ExpandIcon className="h-4 w-4" />
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      {/* Lightbox (native dialog: focus trap and Escape handling built in) */}
      <dialog
        ref={dialogRef}
        onClose={onClose}
        aria-label="Gallery image viewer"
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-transparent"
      >
        {current && (
          <div
            onClick={(e) => e.target === e.currentTarget && close()}
            className="flex h-[100svh] w-screen flex-col items-center justify-center px-4 py-16 sm:px-20"
          >
            <figure className="flex max-h-full flex-col items-center">
              <img
                key={current.file}
                src={imageSrc(current, 1600)}
                alt={current.alt}
                width={current.width}
                height={current.height}
                className="hero-enter max-h-[calc(100svh-10rem)] w-auto object-contain"
              />
              <figcaption className="mt-4 flex w-full items-center justify-between gap-6 text-sm text-ivory/75">
                <span>{current.alt}</span>
                <span className="shrink-0 font-serif text-lg text-ivory italic">
                  {String((index ?? 0) + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
                </span>
              </figcaption>
            </figure>
            <button
              type="button"
              onClick={close}
              className="absolute top-4 right-4 grid h-12 w-12 place-items-center text-ivory/80 transition-colors hover:text-ivory"
              aria-label="Close image viewer"
              autoFocus
            >
              <CloseIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => step(-1)}
              className="absolute top-1/2 left-2 grid h-12 w-12 -translate-y-1/2 place-items-center border border-ivory/20 bg-espresso/40 text-ivory transition-colors hover:bg-ivory hover:text-espresso sm:left-6"
              aria-label="Previous image"
            >
              <ArrowLeftIcon className="h-3 w-4" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="absolute top-1/2 right-2 grid h-12 w-12 -translate-y-1/2 place-items-center border border-ivory/20 bg-espresso/40 text-ivory transition-colors hover:bg-ivory hover:text-espresso sm:right-6"
              aria-label="Next image"
            >
              <ArrowIcon className="h-3 w-4" />
            </button>
          </div>
        )}
      </dialog>
    </section>
  )
}
