'use client';

import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { apiVersion, dataset, projectId } from './sanity/env';
import { schemaTypes } from './sanity/schemas';

export default defineConfig({
  name: 'salmon',
  title: 'Salmon — ადმინისტრირება',
  basePath: '/studio',
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('შიგთავსი')
          .items([
            S.listItem()
              .title('საიტის პარამეტრები')
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            S.divider(),
            S.documentTypeListItem('menuCategory').title('მენიუს კატეგორიები'),
            S.documentTypeListItem('menuItem').title('კერძები'),
            S.documentTypeListItem('allergen').title('ალერგენები'),
            S.divider(),
            S.documentTypeListItem('galleryCategory').title('გალერეის კატეგორიები'),
            S.documentTypeListItem('galleryImage').title('გალერეის ფოტოები'),
            S.divider(),
            S.documentTypeListItem('contactMessage').title('შეტყობინებები'),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
