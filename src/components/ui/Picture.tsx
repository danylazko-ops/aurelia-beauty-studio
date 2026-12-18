import type { SiteImage } from '../../content/images'
import { imageSrc, imageSrcSet } from '../../content/images'

type PictureProps = {
  image: SiteImage
  /** The `sizes` attribute: how wide the image renders at each breakpoint */
  sizes: string
  className?: string
  priority?: boolean
}

/** Responsive, lazily-loaded WebP image with intrinsic dimensions to avoid layout shift. */
export function Picture({ image, sizes, className = '', priority = false }: PictureProps) {
  return (
    <img
      src={imageSrc(image, 1600)}
      srcSet={imageSrcSet(image)}
      sizes={sizes}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      className={`h-full w-full object-cover ${className}`}
      style={image.position ? { objectPosition: image.position } : undefined}
    />
  )
}
