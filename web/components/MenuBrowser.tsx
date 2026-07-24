'use client';

import { useMemo, useState, useEffect } from 'react';
import { DishCard } from './DishCard';
import { SearchIcon } from './Icons';
import { t } from '@/lib/i18n';
import type { MenuCategory, MenuItem } from '@/lib/types';

/** Category filter + debounced search, with an explicit empty state. */
export function MenuBrowser({ categories, items }: { categories: MenuCategory[]; items: MenuItem[] }) {
  const [cat, setCat] = useState('all');
  const [raw, setRaw] = useState('');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const id = setTimeout(() => setQuery(raw), 250);
    return () => clearTimeout(id);
  }, [raw]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((i) => {
      const catOk = cat === 'all' || i.categorySlug === cat;
      const haystack = `${t(i.name)} ${t(i.shortDescription)}`.toLowerCase();
      return catOk && (!q || haystack.includes(q));
    });
  }, [items, cat, query]);

  return (
    <>
      <div className="menu-controls">
        <div className="search-field">
          <label className="sr-only" htmlFor="dish-search">კერძის ძებნა</label>
          <SearchIcon />
          <input
            id="dish-search"
            type="search"
            placeholder="კერძის ძებნა…"
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            autoComplete="off"
          />
        </div>

        <div className="chips" role="group" aria-label="კატეგორიები">
          <button className="chip" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>
            ყველა
          </button>
          {categories.map((c) => (
            <button key={c._id} className="chip" aria-pressed={cat === c.slug} onClick={() => setCat(c.slug)}>
              {t(c.name)}
            </button>
          ))}
        </div>
      </div>

      {visible.length > 0 ? (
        <div className="grid grid-3">
          {visible.map((item, i) => (
            <DishCard key={item._id} item={item} seed={i} />
          ))}
        </div>
      ) : (
        <div className="state">
          <SearchIcon />
          <h3>ვერაფერი მოიძებნა</h3>
          <p>შეცვალეთ საძიებო სიტყვა ან აირჩიეთ სხვა კატეგორია.</p>
        </div>
      )}
    </>
  );
}
