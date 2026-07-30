/**
 * Seed content used until the Sanity dataset is filled.
 * Real address / phone / rating come from the restaurant's Google Business profile.
 * Dishes, prices, photos and full weekly hours are PLACEHOLDERS and are marked as
 * such on the page — they get replaced from /studio.
 */
import type { SiteSettings, MenuCategory, MenuItem, GalleryCategory, Allergen } from './types';

export const RESTAURANT = {
  name: 'Salmon',
  city: 'ბათუმი',
  address: 'აეროპორტის გზატკეცილი 98, ბათუმი 6000',
  addressEn: '98 Airport Hwy, Batumi 6000',
  phone: '+995575777725',
  phoneDisplay: '+995 575 77 77 25',
  email: 'info@salmon.ge',
  mapQuery: '98+Airport+Hwy,+Batumi+6000,+Georgia',
  rating: '4.8',
  reviewCount: '216',
};

export const fallbackSettings: SiteSettings = {
  heroTitle: { ka: 'ზღვის გემო, ყოველდღე ახალი' },
  heroText: {
    ka: 'Salmon არის ზღვის პროდუქტების რესტორანი ბათუმში. ვმუშაობთ ახალ თევზთან, ვცდილობთ თითოეული კერძი იყოს მარტივი, სუფთა და დამახსოვრებადი.',
  },
  introTitle: { ka: 'მარტივი კერძები, ხარისხიანი პროდუქტი' },
  introText: {
    ka: 'ჩვენი სამზარეულო ზღვის პროდუქტებზეა აგებული. ყოველდღიური მიწოდება, სეზონური ბოსტნეული და მინიმალური ჩარევა — რომ თევზის ნამდვილი გემო შენარჩუნდეს.',
  },
  ratingValue: RESTAURANT.rating,
  reviewCount: RESTAURANT.reviewCount,
  heroHours: { ka: '09:30 – 23:00 · ყოველდღე' },
  heroServices: { ka: 'დარბაზი · წაღება · მიტანა' },
  featuredTitle: { ka: 'პოპულარული კერძები' },
  categoriesTitle: { ka: 'კატეგორიები' },
  galleryTitle: { ka: 'ინტერიერი და კერძები' },
  visitTitle: { ka: 'მისამართი და საათები' },
  featuresTitle: { ka: 'რას გთავაზობთ' },
  features: [
    { icon: 'fish', title: { ka: 'ახალი პროდუქტი' }, text: { ka: 'თევზი და ზღვის პროდუქტები ყოველდღიური მიწოდებით.' } },
    { icon: 'chef', title: { ka: 'გამოცდილი გუნდი' }, text: { ka: 'სამზარეულო, რომელიც პროდუქტს ზედმეტად არ ცვლის.' } },
    { icon: 'star', title: { ka: 'მაღალი შეფასება' }, text: { ka: 'სტუმრების შეფასებები Google-ზე.' } },
    { icon: 'wave', title: { ka: 'მშვიდი სივრცე' }, text: { ka: 'დახვეწილი ინტერიერი, კომფორტული განათება.' } },
  ],
  aboutTitle: { ka: 'ჩვენ შესახებ' },
  aboutHistory: {
    ka: 'Salmon ბათუმში გაიხსნა, როგორც ზღვის პროდუქტებზე სპეციალიზებული რესტორანი. იდეა მარტივი იყო: ახალი თევზი, გასაგები კერძები და სივრცე, სადაც სტუმარი კომფორტულად გრძნობს თავს.',
  },
  aboutConcept: {
    ka: 'ეს ტექსტი დროებითია და სრულად რედაქტირებადია ადმინისტრირების პანელიდან — ისტორიის, კონცეფციისა და ღირებულებების განახლება კოდის შეხების გარეშე ხდება.',
  },
  aboutTeam: {
    ka: 'გუნდის აღწერა, შეფ-მზარეულის გამოცდილება და სამზარეულოს მიდგომა — ესეც პანელიდან ივსება.',
  },
  values: [
    { title: { ka: 'ხარისხი' }, text: { ka: 'პროდუქტს ყოველდღე ვამოწმებთ და ვიღებთ სანდო მომწოდებლებისგან.' } },
    { title: { ka: 'სისუფთავე' }, text: { ka: 'სამზარეულოს სტანდარტები და მომზადების პროცესი მუდმივ კონტროლშია.' } },
    { title: { ka: 'გუნდი' }, text: { ka: 'შეფ-მზარეული და გუნდი, რომლებიც პროდუქტს პატივს სცემენ.' } },
  ],
  address: { ka: RESTAURANT.address },
  phone: RESTAURANT.phone,
  email: RESTAURANT.email,
  mapQuery: RESTAURANT.mapQuery,
  openingHours: [
    { day: 'mon', open: '09:30', close: '23:00' },
    { day: 'tue', open: '09:30', close: '23:00' },
    { day: 'wed', open: '09:30', close: '23:00' },
    { day: 'thu', open: '09:30', close: '23:00' },
    { day: 'fri', open: '09:30', close: '23:00' },
    { day: 'sat', open: '09:30', close: '23:00' },
    { day: 'sun', open: '09:30', close: '23:00' },
  ],
  seoTitle: { ka: 'Salmon — ზღვის პროდუქტების რესტორანი ბათუმში' },
  seoDescription: {
    ka: 'Salmon — ზღვის პროდუქტების რესტორანი ბათუმში. ახალი თევზი, ზღვის კერძები, მშვიდი ატმოსფერო.',
  },
};

export const fallbackCategories: MenuCategory[] = [
  { _id: 'c1', slug: 'fish', name: { ka: 'თევზეული' } },
  { _id: 'c2', slug: 'seafood', name: { ka: 'ზღვის პროდუქტები' } },
  { _id: 'c3', slug: 'salads', name: { ka: 'სალათები' } },
  { _id: 'c4', slug: 'soups', name: { ka: 'სუპები' } },
  { _id: 'c5', slug: 'mains', name: { ka: 'ძირითადი კერძები' } },
  { _id: 'c6', slug: 'sides', name: { ka: 'გარნირები' } },
  { _id: 'c7', slug: 'desserts', name: { ka: 'დესერტები' } },
  { _id: 'c8', slug: 'drinks', name: { ka: 'სასმელები' } },
];

export const fallbackAllergens: Allergen[] = [
  { _id: 'a1', code: 'FISH', name: { ka: 'თევზი' } },
  { _id: 'a2', code: 'SHELLFISH', name: { ka: 'კიბოსნაირები' } },
  { _id: 'a3', code: 'GLUTEN', name: { ka: 'გლუტენი' } },
  { _id: 'a4', code: 'DAIRY', name: { ka: 'რძის პროდუქტი' } },
  { _id: 'a5', code: 'EGG', name: { ka: 'კვერცხი' } },
  { _id: 'a6', code: 'NUTS', name: { ka: 'თხილეული' } },
  { _id: 'a7', code: 'SOY', name: { ka: 'სოია' } },
];

const A = (...codes: string[]): Allergen[] =>
  fallbackAllergens.filter((a) => codes.includes(a.code));

const d = (
  id: string,
  slug: string,
  ka: string,
  cat: string,
  desc: string,
  price: number,
  pv: number,
  pu: string,
  flags: Partial<MenuItem> = {},
): MenuItem => ({
  _id: id,
  slug,
  name: { ka },
  categorySlug: cat,
  shortDescription: { ka: desc },
  price,
  portionValue: pv,
  portionUnit: pu,
  ...flags,
});

export const fallbackItems: MenuItem[] = [
  d('m1', 'salmonis-tartari', 'სალმონის ტარტარი', 'fish', 'ახალი ორაგული, ციტრუსი და მწვანილი, მსუბუქი სოუსით.', 32, 180, 'GRAM', { isPopular: true, allergens: A('FISH'), ingredients: [{ ka: 'ორაგული' }, { ka: 'ლიმონი' }, { ka: 'ზეითუნის ზეთი' }, { ka: 'მწვანილი' }], fullDescription: { ka: 'ახალი ორაგული ხელით იჭრება, ემატება ციტრუსის წვენი, ზეითუნის ზეთი და მწვანილი. მიირთმევა გრილად, მსუბუქი სოუსით და ხრაშუნა პურით.' } }),
  d('m2', 'tevzis-dafa', 'თევზის დაფა', 'fish', 'ასორტი ზღვის პროდუქტები ორისთვის ან მეტისთვის.', 95, 900, 'GRAM', { isFeatured: true, allergens: A('FISH', 'SHELLFISH'), ingredients: [{ ka: 'ორაგული' }, { ka: 'კრევეტი' }, { ka: 'რვაფეხა' }, { ka: 'მიდია' }], fullDescription: { ka: 'დღის ასორტი — შემწვარი და ნედლი ზღვის პროდუქტები ერთ დაფაზე, სეზონური გარნირითა და სახლის სოუსებით. გათვლილია ორ ან მეტ ადამიანზე.' } }),
  d('m3', 'shemtsvari-oraguli', 'გრილზე შემწვარი ორაგული', 'fish', 'სეზონური გარნირით და ლიმონის სოუსით.', 46, 280, 'GRAM', { allergens: A('FISH'), fullDescription: { ka: 'ორაგულის ფილე გრილზე, ხრაშუნა კანით. მიირთმევა სეზონური ბოსტნეულითა და ლიმონის სოუსით.' } }),
  d('m4', 'dorado', 'დორადო ღუმელში', 'fish', 'მთლიანი თევზი, მწვანილითა და ზეითუნის ზეთით.', 54, 400, 'GRAM'),
  d('m5', 'tom-iami', 'ტომ იამის სუპი', 'soups', 'ცხარე ზღვის პროდუქტების სუპი ქოქოსის რძით.', 28, 350, 'MILLILITER', { isPopular: true, allergens: A('SHELLFISH', 'FISH'), ingredients: [{ ka: 'კრევეტი' }, { ka: 'ქოქოსის რძე' }, { ka: 'ლემონგრასი' }, { ka: 'ჩილი' }], fullDescription: { ka: 'ტაილანდური კლასიკა ზღვის პროდუქტებით — ცხარე-მჟავე ბულიონი ლემონგრასით, ქოქოსის რძით და ახალი ჩილით.' } }),
  d('m6', 'krem-supi', 'ზღვის პროდუქტების კრემ-სუპი', 'soups', 'ნაზი კრემისებრი ტექსტურა, კრევეტებით.', 26, 350, 'MILLILITER'),
  d('m7', 'krevetebi', 'კრევეტები ნივრის სოუსით', 'seafood', 'შემწვარი კრევეტები კარაქისა და ნივრის სოუსში.', 38, 220, 'GRAM', { isNew: true, allergens: A('SHELLFISH', 'DAIRY'), ingredients: [{ ka: 'კრევეტი' }, { ka: 'ნიორი' }, { ka: 'კარაქი' }, { ka: 'ოხრახუში' }], fullDescription: { ka: 'ტაფაზე შემწვარი კრევეტები ნივრისა და კარაქის სოუსში, ოხრახუშითა და ლიმონით. მიირთმევა ცხლად, პურთან ერთად.' } }),
  d('m8', 'rvafexa', 'რვაფეხა გრილზე', 'seafood', 'ნელა მომზადებული, კარტოფილის გარნირით.', 62, 300, 'GRAM'),
  d('m9', 'zghvis-salata', 'ზღვის სალათა', 'salads', 'ახალი ბოსტნეული და ზღვის პროდუქტები.', 29, 250, 'GRAM', { allergens: A('FISH', 'SHELLFISH'), fullDescription: { ka: 'ახალი ფოთლოვანი ბოსტნეული, ზღვის პროდუქტები და მსუბუქი ციტრუსოვანი სოუსი.' } }),
  d('m10', 'keisris-salata', 'კეისრის სალათა კრევეტებით', 'salads', 'კლასიკური რეცეპტი, სახლის სოუსით.', 27, 250, 'GRAM'),
  d('m11', 'shemtsvari-bostneuli', 'შემწვარი ბოსტნეული', 'sides', 'სეზონური ბოსტნეული ზეითუნის ზეთზე.', 14, 200, 'GRAM'),
  d('m12', 'tiramisu', 'ტირამისუ', 'desserts', 'სახლის დესერტი, ყოველდღიური მომზადებით.', 18, 140, 'GRAM', { allergens: A('DAIRY', 'EGG', 'GLUTEN'), ingredients: [{ ka: 'მასკარპონე' }, { ka: 'კვერცხი' }, { ka: 'ყავა' }, { ka: 'საბოიარდი' }], fullDescription: { ka: 'კლასიკური იტალიური დესერტი — მასკარპონეს კრემი, ყავაში დამბალი ბისკვიტი და კაკაო. მზადდება ყოველდღე.' } }),
];

export const fallbackGalleryCategories: GalleryCategory[] = [
  { _id: 'g1', slug: 'dishes', name: { ka: 'კერძები' } },
  { _id: 'g2', slug: 'interior', name: { ka: 'ინტერიერი' } },
  { _id: 'g3', slug: 'exterior', name: { ka: 'ექსტერიერი' } },
  { _id: 'g4', slug: 'events', name: { ka: 'ღონისძიებები' } },
];
