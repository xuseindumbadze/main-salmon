import { createImageUrlBuilder } from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url';
import { dataset, projectId } from './env';

const builder = createImageUrlBuilder({ projectId, dataset });

/** Sanity's image CDN handles crop, format (WebP/AVIF) and size — no Cloudinary needed. */
export function urlFor(source: SanityImageSource) {
  return builder.image(source).auto('format').fit('max');
}
