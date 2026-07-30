import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { sanityFetch } from '@/sanity/client';
import { SITE_SETTINGS_QUERY } from '@/sanity/queries';
import { RESTAURANT } from '@/lib/fallback';
import { mergeSettings } from '@/lib/settings';
import { t } from '@/lib/i18n';
import { siteUrl } from '@/sanity/env';
import type { SiteSettings } from '@/lib/types';
import './globals.css';

export async function generateMetadata(): Promise<Metadata> {
  const s = mergeSettings(await sanityFetch<SiteSettings>(SITE_SETTINGS_QUERY));
  const title = t(s.seoTitle) || 'Salmon — ზღვის პროდუქტების რესტორანი ბათუმში';
  const description = t(s.seoDescription) || '';

  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: '%s — Salmon' },
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      locale: 'ka_GE',
      siteName: 'Salmon',
      url: siteUrl,
      images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Salmon — სალმონი, ბათუმი' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.jpg'],
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
        { url: '/favicon-16.png', type: 'image/png', sizes: '16x16' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
    },
    alternates: { canonical: '/' },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = mergeSettings(await sanityFetch<SiteSettings>(SITE_SETTINGS_QUERY));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: 'Salmon',
    servesCuisine: 'Seafood',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '98 Airport Hwy',
      addressLocality: 'Batumi',
      postalCode: '6000',
      addressCountry: 'GE',
    },
    telephone: settings.phone || RESTAURANT.phone,
    priceRange: '$$',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: settings.ratingValue || RESTAURANT.rating,
      reviewCount: settings.reviewCount || RESTAURANT.reviewCount,
    },
  };

  return (
    <html lang="ka">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Georgian:wght@400;500&family=Noto+Serif+Georgian:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a className="skip-link" href="#main">გადასვლა ძირითად შიგთავსზე</a>
        <Header />
        <main id="main">{children}</main>
        <Footer settings={settings} />
      </body>
    </html>
  );
}
