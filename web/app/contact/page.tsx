import type { Metadata } from 'next';
import { WaveRule } from '@/components/Ornaments';
import { ContactForm } from '@/components/ContactForm';
import { PinIcon, PhoneIcon, MailIcon, StarIcon, InfoIcon, FacebookIcon, InstagramIcon } from '@/components/Icons';
import { sanityFetch } from '@/sanity/client';
import { SITE_SETTINGS_QUERY } from '@/sanity/queries';
import { RESTAURANT } from '@/lib/fallback';
import { mergeSettings, isFilled } from '@/lib/settings';
import { t, DAY_LABELS } from '@/lib/i18n';
import type { SiteSettings } from '@/lib/types';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'კონტაქტი',
  description: 'Salmon-ის მისამართი, ტელეფონი, სამუშაო საათები და საკონტაქტო ფორმა.',
};

export default async function ContactPage() {
  const remote = await sanityFetch<SiteSettings>(SITE_SETTINGS_QUERY);
  const s = mergeSettings(remote);
  const hours = s.openingHours ?? [];
  // The note only shows while the hours are still the seed ones.
  const hoursArePlaceholder = !isFilled(remote?.openingHours);
  const mapQuery = s.mapQuery || RESTAURANT.mapQuery;

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">Salmon</p>
          <h1>კონტაქტი</h1>
          <p>დაგვიკავშირდით ან მოგვწერეთ — მალე გიპასუხებთ.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid grid-2">
            <div>
              <p className="eyebrow">საკონტაქტო ინფორმაცია</p>
              <h2>სად და როგორ გვიპოვით</h2>
              <WaveRule />
              <ul className="info-list">
                <li><PinIcon /><span><strong>მისამართი</strong>{t(s.address) || RESTAURANT.address}</span></li>
                <li><PhoneIcon /><span><strong>ტელეფონი</strong><a href={`tel:${s.phone || RESTAURANT.phone}`}>{RESTAURANT.phoneDisplay}</a></span></li>
                <li><MailIcon /><span><strong>ელფოსტა</strong><a href={`mailto:${s.email || RESTAURANT.email}`}>{s.email || RESTAURANT.email}</a></span></li>
                <li><StarIcon /><span><strong>შეფასება</strong>{s.ratingValue || RESTAURANT.rating} · {s.reviewCount || RESTAURANT.reviewCount} შეფასება Google-ზე</span></li>
              </ul>

              <h3 style={{ marginTop: 40 }}>სამუშაო საათები</h3>
              <table className="hours">
                <tbody>
                  {hours.map((h) => (
                    <tr key={h.day}>
                      <th scope="row">{DAY_LABELS[h.day] ?? h.day}</th>
                      <td>{h.closed ? 'დაკეტილია' : `${h.open ?? ''} – ${h.close ?? ''}`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {hoursArePlaceholder && (
                <div className="note" style={{ marginTop: 16 }}>
                  <InfoIcon /> საათები დროებითია — დაზუსტების შემდეგ განახლდება ადმინისტრირების პანელიდან.
                </div>
              )}

              <h3 style={{ marginTop: 32 }}>სოციალური ქსელები</h3>
              <div className="socials">
                <a href={s.facebook || '#'} aria-label="Facebook" target="_blank" rel="noreferrer"><FacebookIcon /></a>
                <a href={s.instagram || '#'} aria-label="Instagram" target="_blank" rel="noreferrer"><InstagramIcon /></a>
              </div>
            </div>

            <div>
              <p className="eyebrow">შეტყობინება</p>
              <h2>მოგვწერეთ</h2>
              <WaveRule />
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-sand" id="map">
        <div className="wrap">
          <div className="section-head center">
            <p className="eyebrow">რუკა</p>
            <h2>Salmon ბათუმში</h2>
            <WaveRule center />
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
      </section>
    </>
  );
}
