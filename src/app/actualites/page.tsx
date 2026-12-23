import Link from 'next/link';
import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Actualités & Articles B2B | PRATIK',
  description: 'Guides d’approvisionnement, retours terrain, fiches techniques et nouveautés PRATIK.',
  openGraph: {
    title: 'Actualités & Articles B2B | PRATIK',
    description: 'Guides d’approvisionnement, retours terrain et nouveautés PRATIK.',
    type: 'website',
  },
};

export const revalidate = 60;

type PublicationRow = {
  id: string;
  slug: string;
  title: string;
  category: string | null;
  summary: string | null;
  cover_image_url: string | null;
  author_name: string | null;
  published_at: string | null;
  tags: string[] | null;
};

async function getPublications(): Promise<PublicationRow[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return [];
  try {
    const supabase = createClient(url, key);
    const { data } = await supabase
      .from('publications')
      .select('id, slug, title, category, summary, cover_image_url, author_name, published_at, tags')
      .eq('published', true)
      .order('published_at', { ascending: false });
    return data ?? [];
  } catch {
    return [];
  }
}

export default async function ActualitesPage() {
  const items = await getPublications();

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Actualités PRATIK',
          description: 'Articles commerciaux et guides d’approvisionnement B2B.',
        }}
      />

      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Actualités &amp; Guides B2B</h1>
          <p className="mt-2 text-slate-600">
            Publications officielles, équipements et conseils d’approvisionnement.
          </p>
        </div>
        <Link
          href="/devis"
          className="rounded-lg bg-[#0B2D6B] px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
        >
          Demander un devis
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center text-slate-600">
          Aucune publication active pour le moment. Publiez un article depuis <strong>/admin</strong>.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((pub) => (
            <article
              key={pub.id}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              {pub.cover_image_url ? (
                <img
                  src={pub.cover_image_url}
                  alt={pub.title}
                  className="h-44 w-full object-cover"
                />
              ) : null}
              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#0B2D6B]">
                  {pub.category || 'actualites'}
                </span>
                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  <Link href={`/actualites/${pub.slug}`} className="hover:underline">
                    {pub.title}
                  </Link>
                </h2>
                {pub.summary ? (
                  <p className="mt-2 line-clamp-3 text-sm text-slate-600">{pub.summary}</p>
                ) : null}
                <div className="mt-auto pt-4 text-xs text-slate-500">
                  {pub.author_name || 'Équipe PRATIK'}
                  {pub.published_at
                    ? ` · ${new Date(pub.published_at).toLocaleDateString('fr-FR')}`
                    : ''}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
