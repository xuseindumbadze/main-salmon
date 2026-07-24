import Link from 'next/link';
import Image from 'next/image';
import { FacebookIcon, InstagramIcon } from './Icons';
import { t } from '@/lib/i18n';
import type { SiteSettings } from '@/lib/types';
import { RESTAURANT } from '@/lib/fallback';

export function Footer({ settings }: { settings: SiteSettings }) {
  const address = t(settings.address) || RESTAURANT.address;
  const phone = settings.phone || RESTAURANT.phone;
  const email = settings.email || RESTAURANT.email;

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Image
              className="footer-logo"
              src="/logo-on-dark.png"
              alt="Salmon"
              width={1133}
              height={525}
            />
            <p>ზღვის პროდუქტების რესტორანი ბათუმში — ახალი თევზი, ზღვის კერძები და მშვიდი, დახვეწილი ატმოსფერო.</p>
            <div className="socials">
              <a href={settings.facebook || '#'} aria-label="Facebook" target="_blank" rel="noreferrer">
                <FacebookIcon />
              </a>
              <a href={settings.instagram || '#'} aria-label="Instagram" target="_blank" rel="noreferrer">
                <InstagramIcon />
              </a>
            </div>
          </div>

          <div>
            <h4>გვერდები</h4>
            <ul>
              <li><Link href="/">მთავარი</Link></li>
              <li><Link href="/menu">მენიუ</Link></li>
              <li><Link href="/gallery">გალერეა</Link></li>
              <li><Link href="/about">ჩვენ შესახებ</Link></li>
              <li><Link href="/contact">კონტაქტი</Link></li>
            </ul>
          </div>

          <div>
            <h4>კონტაქტი</h4>
            <ul>
              <li>{address}</li>
              <li><a href={`tel:${phone}`}>{RESTAURANT.phoneDisplay}</a></li>
              <li><a href={`mailto:${email}`}>{email}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Salmon. ყველა უფლება დაცულია.</span>
          <Link href="/studio">ადმინისტრირება</Link>
        </div>
      </div>
    </footer>
  );
}
