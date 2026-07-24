import { localeString, localeText } from './locale';
import { menuCategory } from './menuCategory';
import { menuItem } from './menuItem';
import { allergen } from './allergen';
import { galleryCategory, galleryImage } from './gallery';
import { siteSettings } from './siteSettings';
import { contactMessage } from './contactMessage';

export const schemaTypes = [
  localeString,
  localeText,
  siteSettings,
  menuCategory,
  menuItem,
  allergen,
  galleryCategory,
  galleryImage,
  contactMessage,
];
