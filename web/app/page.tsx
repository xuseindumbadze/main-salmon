import Link from 'next/link';
import { WaveRule } from '@/components/Ornaments';
import { SmartImage } from '@/components/SmartImage';
import { DishCard } from '@/components/DishCard';
import { CATEGORY_ICONS, FishIcon, ChefIcon, StarIcon, WaveIcon, PinIcon, ClockIcon, PhoneIcon } from '@/components/Icons';
import { sanityFetch } from '@/sanity/client';
import { SITE_SETTINGS_QUERY, MENU_CATEGORIES_QUERY, FEATURED_ITEMS_QUERY, GALLERY_IMAGES_QUERY } from '@/sanity/queries';
import { fallbackCategories, fallbackItems, RESTAURANT } from '@/lib/fallback';
import { mergeSettings } from '@/lib/settings';
import { t } from '@/lib/i18n';
import type { SiteSettings, MenuCategory, MenuItem, GalleryImageDoc } from '@/lib/types';

export const revalidate = 60;

export default async function HomePage() {
  const settings = mergeSettings(await sanityFetch<SiteSettings>(SITE_SETTINGS_QUERY));
  const categories = (await sanityFetch<MenuCategory[]>(MENU_CATEGORIES_QUERY)) ?? fallbackCategories;
  const featured = (await sanityFetch<MenuItem[]>(FEATURED_ITEMS_QUERY)) ?? fallbackItems.slice(0, 3);
  const gallery = (await sanityFetch<GalleryImageDoc[]>(GALLERY_IMAGES_QUERY)) ?? [];
  const strip = gallery.slice(0, 4);
  const mapQuery = settings.mapQuery || RESTAURANT.mapQuery;

  return (
    <>
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <SmartImage image={settings.heroImage} alt="" seed={1} tone="navy" sizes="100vw" priority />
        </div>
        <div className="wrap">
          <div className="hero-inner">
            <p className="eyebrow">ბათუმი · ზღვის პროდუქტები</p>
            <h1>{t(settings.heroTitle)}</h1>
            <WaveRule />
            <p>{t(settings.heroText)}</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/menu">მენიუს ნახვა</Link>
              <Link className="btn btn-ghost" href="/contact">დაგვიკავშირდით</Link>
              <Link className="btn btn-ghost" href="/contact#map">მდებარეობა</Link>
            </div>
            <div className="hero-meta">
              <span><strong>{RESTAURANT.rating}</strong> · {RESTAURANT.reviewCount} შეფასება</span>
              <span><strong>09:30 – 23:00</strong> · ყოველდღე</span>
              <span><strong>დარბაზი</strong> · წაღება · მიტანა</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid grid-2">
            <div>
              <p className="eyebrow">რესტორნის შესახებ</p>
              <h2>{t(settings.introTitle)}</h2>
              <WaveRule />
              <p>{t(settings.introText)}</p>
              <Link className="btn btn-outline" href="/about">გაიგე მეტი</Link>
            </div>
            <div className="media-frame">
              <SmartImage image={settings.introImage} alt="რესტორნის ინტერიერი" seed={3} sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-sand">
        <div className="wrap">
          <div className="section-head center">
            <p className="eyebrow">გამორჩეული</p>
            <h2>პოპულარული კერძები</h2>
            <WaveRule center />
          </div>
          <div className="grid grid-3">
            {featured.map((item, i) => <DishCard key={item._id} item={item} seed={i} />)}
          </div>
          <p style={{ textAlign: 'center', marginTop: 32 }}>
            <Link className="btn btn-outline" href="/menu">სრული მენიუ</Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head center">
            <p className="eyebrow">მენიუ</p>
            <h2>კატეგორიები</h2>
            <WaveRule center />
          </div>
          <div className="grid grid-4">
            {categories.map((c) => {
              const Icon = CATEGORY_ICONS[c.slug] ?? FishIcon;
              return (
                <Link key={c._id} className="cat-tile" href="/menu">
                  <Icon />
                  <span>{t(c.name)}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-sand">
        <div className="wrap">
          <div className="section-head center">
            <p className="eyebrow">გალერეა</p>
            <h2>ინტერიერი და კერძები</h2>
            <WaveRule center />
          </div>
          <div className="gallery-grid">
            {(strip.length > 0 ? strip : [0, 1, 2, 3]).map((g, i) => (
              <div className="gallery-item" key={typeof g === 'number' ? i : g._id} aria-hidden="true">
                <SmartImage
                  image={typeof g === 'number' ? undefined : g.image}
                  alt=""
                  seed={20 + i}
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', marginTop: 32 }}>
            <Link className="btn btn-outline" href="/gallery">გალერეის ნახვა</Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head center">
            <p className="eyebrow">რატომ Salmon</p>
            <h2>რას გთავაზობთ</h2>
            <WaveRule center />
          </div>
          <div className="grid grid-4">
            <div className="feature"><span className="feature-icon"><FishIcon /></span><h3>ახალი პროდუქტი</h3><p>თევზი და ზღვის პროდუქტები ყოველდღიური მიწოდებით.</p></div>
            <div className="feature"><span className="feature-icon"><ChefIcon /></span><h3>გამოცდილი გუნდი</h3><p>სამზარეულო, რომელიც პროდუქტს ზედმეტად არ ცვლის.</p></div>
            <div className="feature"><span className="feature-icon"><StarIcon /></span><h3>{RESTAURANT.rating} შეფასება</h3><p>{RESTAURANT.reviewCount} შეფასება Google-ზე სტუმრებისგან.</p></div>
            <div className="feature"><span className="feature-icon"><WaveIcon /></span><h3>მშვიდი სივრცე</h3><p>დახვეწილი ინტერიერი, კომფორტული განათება.</p></div>
          </div>
        </div>
      </section>

      <section className="section section-sand">
        <div className="wrap">
          <div className="grid grid-2">
            <div>
              <p className="eyebrow">მოგვინახულეთ</p>
              <h2>მისამართი და საათები</h2>
              <WaveRule />
              <ul className="info-list">
                <li><PinIcon /><span><strong>მისამართი</strong>{t(settings.address) || RESTAURANT.address}</span></li>
                <li><ClockIcon /><span><strong>სამუშაო საათები</strong>ყოველდღე 09:30 – 23:00</span></li>
                <li><PhoneIcon /><span><strong>ტელეფონი</strong><a href={`tel:${settings.phone || RESTAURANT.phone}`}>{RESTAURANT.phoneDisplay}</a></span></li>
              </ul>
              <div style={{ marginTop: 24 }}>
                <Link className="btn btn-outline" href="/contact">საკონტაქტო გვერდი</Link>
              </div>
            </div>
            <div className="map-frame">
              <iframe
                title="Salmon რუკაზე"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${mapQuery}&z=15&output=embed`}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
