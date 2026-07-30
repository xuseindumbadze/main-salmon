import { groq } from 'next-sanity';

export const SITE_SETTINGS_QUERY = groq`*[_type == "siteSettings"][0]{
  heroTitle, heroText, heroImage, introTitle, introText, introImage,
  ratingValue, reviewCount, heroHours, heroServices,
  featuredTitle, categoriesTitle, galleryTitle, visitTitle,
  featuresTitle, features,
  aboutTitle, aboutHistory, aboutConcept, aboutTeam, aboutImage, values,
  address, phone, email, mapQuery, facebook, instagram,
  openingHours, seoTitle, seoDescription
}`;

export const MENU_CATEGORIES_QUERY = groq`*[_type == "menuCategory" && isVisible != false]
  | order(sortOrder asc){ _id, name, "slug": slug.current, description }`;

export const MENU_ITEMS_QUERY = groq`*[_type == "menuItem" && isAvailable != false]
  | order(sortOrder asc, name.ka asc){
    _id, name, "slug": slug.current, price, shortDescription, fullDescription,
    portionValue, portionUnit, image, isPopular, isNew, isFeatured,
    "categorySlug": category->slug.current,
    "allergens": allergens[]->{ _id, code, name }
  }`;

export const FEATURED_ITEMS_QUERY = groq`*[_type == "menuItem" && isAvailable != false && (isFeatured == true || isPopular == true)]
  | order(sortOrder asc)[0...3]{
    _id, name, "slug": slug.current, price, shortDescription,
    portionValue, portionUnit, image, isPopular, isNew, isFeatured,
    "allergens": allergens[]->{ _id, code, name }
  }`;

export const MENU_ITEM_SLUGS_QUERY = groq`*[_type == "menuItem" && defined(slug.current)]{ "slug": slug.current }`;

export const MENU_ITEM_BY_SLUG_QUERY = groq`*[_type == "menuItem" && slug.current == $slug][0]{
  _id, name, "slug": slug.current, price, shortDescription, fullDescription,
  portionValue, portionUnit, image, isPopular, isNew, isFeatured, isAvailable,
  "categorySlug": category->slug.current,
  "categoryName": category->name,
  "allergens": allergens[]->{ _id, code, name },
  ingredients
}`;

export const GALLERY_CATEGORIES_QUERY = groq`*[_type == "galleryCategory" && isVisible != false]
  | order(sortOrder asc){ _id, name, "slug": slug.current }`;

export const GALLERY_IMAGES_QUERY = groq`*[_type == "galleryImage" && isVisible != false]
  | order(sortOrder asc){ _id, image, title, alt, "categorySlug": category->slug.current }`;
