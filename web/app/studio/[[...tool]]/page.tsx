/**
 * Sanity Studio — the admin panel — served at /studio inside this same app.
 * One project, one deploy, one domain.
 */
import { NextStudio } from 'next-sanity/studio';
import config from '../../../sanity.config';

export const dynamic = 'force-static';
export const metadata = { title: 'Salmon — ადმინისტრირება', robots: { index: false, follow: false } };

export default function StudioPage() {
  return <NextStudio config={config} />;
}
