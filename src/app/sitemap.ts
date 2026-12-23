import type { MetadataRoute } from 'next';
import { createClient } from '@supabase/supabase-js';

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://pratik.example.com').replace(/\/$/, '');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    '',
    '/catalogue',
    '/boutique',
    '/devis',
    '/partenaires',
    '/actualites',
    '/contact',
    '/mentions-legales',
    '/confidentialite',
    '/conditions',
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return staticRoutes;

  try {
    const supabase = createClient(url, key);
    const [{ data: pubs }, { data: prods }] = await Promise.all([
      supabase.from('publications').select('slug, updated_at').eq('published', true),
      supabase.from('products').select('slug, updated_at'),
    ]);

    const pubRoutes = (pubs ?? []).map((p) => ({
      url: `${BASE_URL}/actualites/${p.slug}`,
      lastModified: p.updated_at ? new Date(p.updated_at) : new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));

    const prodRoutes = (prods ?? []).map((p) => ({
      url: `${BASE_URL}/catalogue/${p.slug}`,
      lastModified: p.updated_at ? new Date(p.updated_at) : new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    }));

    return [...staticRoutes, ...pubRoutes, ...prodRoutes];
  } catch {
    return staticRoutes;
  }
}
