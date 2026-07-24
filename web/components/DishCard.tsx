import Link from 'next/link';
import { SmartImage } from './SmartImage';
import { AllergenList } from './AllergenList';
import { t, portion } from '@/lib/i18n';
import type { MenuItem } from '@/lib/types';

export function DishCard({ item, seed = 0 }: { item: MenuItem; seed?: number }) {
  const name = t(item.name);
  const badges: string[] = [];
  if (item.isFeatured) badges.push('გამორჩეული');
  if (item.isPopular) badges.push('პოპულარული');
  if (item.isNew) badges.push('ახალი');

  return (
    <article className="card">
      <Link href={`/menu/${item.slug}`} className="card-link" aria-label={`${name} — დეტალურად`}>
        <div className="card-media">
          <SmartImage image={item.image} alt={t(item.image?.alt) || name} seed={seed} />
          {badges.length > 0 && (
            <div className="card-badges">
              {badges.map((b) => (
                <span key={b} className={`badge${b === 'გამორჩეული' ? ' badge-gold' : ''}`}>
                  {b}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="card-body">
          <h3 className="card-title">{name}</h3>
          <p className="card-desc">{t(item.shortDescription)}</p>
          <AllergenList allergens={item.allergens} compact />
          <div className="card-foot">
            <span className="price">{item.price != null ? `${item.price} ₾` : '—'}</span>
            <span className="portion">{portion(item.portionValue, item.portionUnit)}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
