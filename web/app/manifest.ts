import type { MetadataRoute } from 'next';

/** Lets the logo show correctly when the site is added to a phone's home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Salmon — ზღვის პროდუქტების რესტორანი',
    short_name: 'Salmon',
    description: 'ზღვის პროდუქტების რესტორანი ბათუმში.',
    start_url: '/',
    display: 'standalone',
    background_color: '#faf6ee',
    theme_color: '#172736',
    lang: 'ka',
    icons: [
      { src: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
