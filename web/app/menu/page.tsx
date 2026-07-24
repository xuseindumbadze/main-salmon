import type { Metadata } from 'next';
import { MenuBrowser } from '@/components/MenuBrowser';
import { InfoIcon } from '@/components/Icons';
import { sanityFetch } from '@/sanity/client';
import { MENU_CATEGORIES_QUERY, MENU_ITEMS_QUERY } from '@/sanity/queries';
import { fallbackCategories, fallbackItems } from '@/lib/fallback';
import type { MenuCategory, MenuItem } from '@/lib/types';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'მენიუ',
  description: 'Salmon-ის მენიუ: თევზეული, ზღვის პროდუქტები, სალათები, სუპები და დესერტები.',
};

export default async function MenuPage() {
  const sanityCats = await sanityFetch<MenuCategory[]>(MENU_CATEGORIES_QUERY);
  const sanityItems = await sanityFetch<MenuItem[]>(MENU_ITEMS_QUERY);

  const categories = sanityCats ?? fallbackCategories;
  const items = sanityItems ?? fallbackItems;
  const isPlaceholder = sanityItems === null;

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">Salmon</p>
          <h1>მენიუ</h1>
          <p>კერძები კატეგორიების მიხედვით. მენიუ იმართება ადმინისტრირების პანელიდან.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          {isPlaceholder && (
            <div className="note">
              <InfoIcon /> კერძები, აღწერები და ფასები დროებითი მაგალითებია — რეალური მენიუ ჩაიტვირთება
              ადმინისტრირების პანელიდან (/studio).
            </div>
          )}
          <MenuBrowser categories={categories} items={items} />
        </div>
      </section>
    </>
  );
}
