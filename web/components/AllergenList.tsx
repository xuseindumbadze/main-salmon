import { t } from '@/lib/i18n';
import type { Allergen } from '@/lib/types';

/** Allergens matter for safety — shown plainly, never hidden behind an icon. */
export function AllergenList({ allergens, compact = false }: { allergens?: Allergen[]; compact?: boolean }) {
  if (!allergens?.length) return null;

  if (compact) {
    return (
      <p className="allergen-inline">
        <span className="sr-only">ალერგენები: </span>
        <span aria-hidden="true">ალერგენები: </span>
        {allergens.map((a) => t(a.name)).join(', ')}
      </p>
    );
  }

  return (
    <div className="allergen-block">
      <h3 className="allergen-title">ალერგენები</h3>
      <ul className="allergen-chips">
        {allergens.map((a) => (
          <li key={a._id} className="allergen-chip">{t(a.name)}</li>
        ))}
      </ul>
      <p className="allergen-note">
        თუ რაიმე ალერგია გაქვთ, გთხოვთ, შეკვეთამდე აცნობოთ ოფიციანტს.
      </p>
    </div>
  );
}
