import type { Metadata } from 'next';
import Link from 'next/link';
import { WaveRule } from '@/components/Ornaments';
import { SmartImage } from '@/components/SmartImage';
import { PhotoFrame } from '@/components/PhotoFrame';
import { FishIcon, LeafIcon, ChefIcon } from '@/components/Icons';
import { sanityFetch } from '@/sanity/client';
import { SITE_SETTINGS_QUERY } from '@/sanity/queries';
import { mergeSettings } from '@/lib/settings';
import { t } from '@/lib/i18n';
import type { SiteSettings } from '@/lib/types';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'ჩვენ შესახებ',
  description: 'Salmon-ის ისტორია, კონცეფცია, გუნდი და ღირებულებები.',
};

const VALUE_ICONS = [FishIcon, LeafIcon, ChefIcon];

export default async function AboutPage() {
  const s = mergeSettings(await sanityFetch<SiteSettings>(SITE_SETTINGS_QUERY));
  const values = s.values ?? [];

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">Salmon</p>
          <h1>{t(s.aboutTitle) || 'ჩვენ შესახებ'}</h1>
          <p>რესტორნის ისტორია, კონცეფცია და ღირებულებები.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid grid-2">
            <div>
              <p className="eyebrow">ისტორია</p>
              <h2>როგორ დაიწყო Salmon</h2>
              <WaveRule />
              <p>{t(s.aboutHistory)}</p>
              <p>{t(s.aboutConcept)}</p>
            </div>
            <PhotoFrame ornate>
              <SmartImage image={s.aboutImage} alt="რესტორნის ინტერიერი" seed={5} sizes="(max-width: 768px) 100vw, 50vw" />
            </PhotoFrame>
          </div>
        </div>
      </section>

      <section className="section section-sand">
        <div className="wrap">
          <div className="section-head center">
            <p className="eyebrow">ღირებულებები</p>
            <h2>რაზე ვდგავართ</h2>
            <WaveRule center />
          </div>
          <div className="grid grid-3">
            {values.map((v, i) => {
              const Icon = VALUE_ICONS[i % VALUE_ICONS.length];
              return (
                <div className="feature" key={i}>
                  <span className="feature-icon"><Icon /></span>
                  <h3>{t(v.title)}</h3>
                  <p>{t(v.text)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid grid-2">
            <PhotoFrame ornate>
              <SmartImage image={undefined} alt="შეფ-მზარეული" seed={6} sizes="(max-width: 768px) 100vw, 50vw" />
            </PhotoFrame>
            <div>
              <p className="eyebrow">სამზარეულო</p>
              <h2>შეფ-მზარეული და გუნდი</h2>
              <WaveRule />
              <p>{t(s.aboutTeam)}</p>
              <Link className="btn btn-outline" href="/gallery">ინტერიერის ფოტოები</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
