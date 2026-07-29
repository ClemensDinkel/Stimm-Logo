import { clsx } from 'clsx'

export enum IconSize {
  xs = 'extra-small',
  sm = 'small',
  md = 'medium',
  default = 'default'
}

/** Ergebnis eines `?as=img`-Imports über vite-imagetools. */
export interface ImageSource {
  src: string;
  w: number;
  h: number;
  srcset?: string;
}

interface ImageFrameProps {
  source: ImageSource;
  alt: string;
  size?: IconSize;
  /** Für das erste sichtbare Bild: lädt sofort statt lazy. */
  eager?: boolean;
}
interface IconFrameProps {
  source: ImageSource;
  alt: string;
}

/**
 * Wächst mit dem Viewport statt fest bei 280px zu kleben.
 * Tailwind-Breakpoints: sm = 640px, md = 768px.
 */
export const responsiveImageClass = 'w-full max-w-[280px] sm:max-w-[420px] md:max-w-[560px]'

const sizeToClass = (size: IconSize = IconSize.default) => {
  switch (size) {
    case IconSize.xs: return clsx('w-[80px]')
    case IconSize.sm: return clsx('w-[180px]')
    case IconSize.md: return clsx(responsiveImageClass)
    default: return undefined
  }
}

// Muss zu sizeToClass passen, damit der Browser die richtige srcset-Variante wählt.
const sizeToSizes = (size: IconSize = IconSize.default) => {
  switch (size) {
    case IconSize.xs: return '80px'
    case IconSize.sm: return '180px'
    case IconSize.md: return '(min-width: 768px) 560px, (min-width: 640px) 420px, 280px'
    default: return undefined
  }
}

export const Image = ({ source, size, alt, eager }: ImageFrameProps) => (
  <img
    className={clsx('rounded-lg', sizeToClass(size))}
    src={source.src}
    srcSet={source.srcset}
    sizes={sizeToSizes(size)}
    width={source.w}
    height={source.h}
    alt={alt}
    loading={eager ? 'eager' : 'lazy'}
    decoding="async"
  />
)

export const Icon = ({ source, alt }: IconFrameProps) => (
  <img
    // w-auto ist nötig: sonst gewinnt das width-Attribut über die feste Höhe und verzerrt das Icon.
    className='h-[40px] w-auto rounded-full border border-white'
    src={source.src}
    srcSet={source.srcset}
    sizes='40px'
    width={source.w}
    height={source.h}
    alt={alt}
    loading='lazy'
    decoding='async'
  />
)
