import type { StaticImageData } from 'next/image'

export type ImageSrc = string | StaticImageData

/** Normalize Next StaticImageData or string URLs for <img src> */
export function imageSrc(src: ImageSrc): string {
  return typeof src === 'string' ? src : src.src
}
