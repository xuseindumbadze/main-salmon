import Image from 'next/image';
import { urlFor } from '@/sanity/image';
import { PhotoPlaceholder } from './Ornaments';
import type { SanityImage } from '@/lib/types';

/**
 * Renders a Sanity image when one exists, otherwise the branded placeholder.
 * Sanity's CDN does the resizing and WebP/AVIF conversion via urlFor().
 */
export function SmartImage({
  image,
  alt,
  seed = 0,
  tone = 'sand',
  sizes = '(max-width: 768px) 100vw, 33vw',
  priority = false,
}: {
  image?: SanityImage;
  alt: string;
  seed?: number;
  tone?: 'sand' | 'navy';
  sizes?: string;
  priority?: boolean;
}) {
  if (!image?.asset?._ref) {
    return <PhotoPlaceholder seed={seed} label={alt} tone={tone} />;
  }
  return (
    <Image
      src={urlFor(image).width(1200).url()}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      style={{ objectFit: 'cover' }}
    />
  );
}
