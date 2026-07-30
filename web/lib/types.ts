export type Locale = 'ka' | 'en' | 'ru';

export type LocaleText = { ka?: string; en?: string; ru?: string } | null | undefined;

export interface SanityImage {
  _type?: string;
  asset?: { _ref: string; _type?: string };
  hotspot?: unknown;
  crop?: unknown;
  alt?: LocaleText;
}

export interface Allergen {
  _id: string;
  code: string;
  name: LocaleText;
}

export interface MenuCategory {
  _id: string;
  name: LocaleText;
  slug: string;
  description?: LocaleText;
}

export interface MenuItem {
  _id: string;
  name: LocaleText;
  slug: string;
  price?: number;
  shortDescription?: LocaleText;
  fullDescription?: LocaleText;
  portionValue?: number;
  portionUnit?: string;
  image?: SanityImage;
  categorySlug?: string;
  isPopular?: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  isAvailable?: boolean;
  allergens?: Allergen[];
  ingredients?: LocaleText[];
  categoryName?: LocaleText;
}

export interface GalleryCategory {
  _id: string;
  name: LocaleText;
  slug: string;
}

export interface GalleryImageDoc {
  _id: string;
  image?: SanityImage;
  title?: LocaleText;
  alt?: LocaleText;
  categorySlug?: string;
}

export interface OpeningHour {
  day: string;
  open?: string;
  close?: string;
  closed?: boolean;
}

export interface Feature {
  icon?: string;
  title?: LocaleText;
  text?: LocaleText;
}

export interface SiteSettings {
  heroTitle?: LocaleText;
  heroText?: LocaleText;
  heroImage?: SanityImage;
  introTitle?: LocaleText;
  introText?: LocaleText;
  introImage?: SanityImage;
  ratingValue?: string;
  reviewCount?: string;
  heroHours?: LocaleText;
  heroServices?: LocaleText;
  featuredTitle?: LocaleText;
  categoriesTitle?: LocaleText;
  galleryTitle?: LocaleText;
  visitTitle?: LocaleText;
  featuresTitle?: LocaleText;
  features?: Feature[];
  aboutTitle?: LocaleText;
  aboutHistory?: LocaleText;
  aboutConcept?: LocaleText;
  aboutTeam?: LocaleText;
  aboutImage?: SanityImage;
  values?: { title?: LocaleText; text?: LocaleText }[];
  address?: LocaleText;
  phone?: string;
  email?: string;
  mapQuery?: string;
  facebook?: string;
  instagram?: string;
  openingHours?: OpeningHour[];
  seoTitle?: LocaleText;
  seoDescription?: LocaleText;
}
