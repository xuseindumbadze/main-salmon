import { createClient } from 'next-sanity';
import { apiVersion, dataset, projectId } from './env';

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
});

/**
 * Safe fetch.
 * If Sanity is unreachable or empty (e.g. before any content is entered),
 * this returns null and the page falls back to the built-in seed content —
 * so the site always renders instead of crashing.
 */
export async function sanityFetch<T>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
  try {
    const data = await client.fetch<T>(query, params, {
      next: { revalidate: 60 },
    });
    if (data === null || data === undefined) return null;
    if (Array.isArray(data) && data.length === 0) return null;
    return data;
  } catch {
    return null;
  }
}
