import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import { JsonLd } from '@/components/seo/JsonLd';

export const revalidate = 60;

async function getArticle(slug: string) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  const supabase = createClient(url, key);
  const { data } = await supabase
    .from('publications')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .maybeSingle();
  return data;
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: 'Article introuvable | PRATIK' };

  const title = article.seo_title || `${article.title} | PRATIK`;
  const description = article.seo_description || article.summary || '';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      images: article.cover_image_url ? [{ url: article.cover_image_url }] : undefined,
    },
  };
}

export default async function ArticleDetailPage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.summary || '',
          author: { '@type': 'Organization', name: article.author_name || 'PRATIK' },
          datePublished: article.published_at || article.created_at,
          image: article.cover_image_url ? [article.cover_image_url] : undefined,
        }}
      />

      <Link href="/actualites" className="text-sm font-medium text-[#0B2D6B] hover:underline">
        Retour aux actualites
      </Link>

      <h1 className="mt-4 text-3xl font-bold text-slate-900">{article.title}</h1>
      <p className="mt-2 text-sm text-slate-500">
        {article.author_name || 'Equipe PRATIK'} · {article.category || 'actualites'}
      </p>

      {article.cover_image_url ? (
        <img
          src={article.cover_image_url}
          alt={article.title}
          className="mt-6 max-h-[420px] w-full rounded-xl object-cover"
        />
      ) : null}

      {article.video_url ? (
        <div className="mt-6">
          <video controls src={article.video_url} className="w-full rounded-xl bg-black" />
        </div>
      ) : null}

      {article.summary ? (
        <p className="mt-6 rounded-lg bg-slate-50 p-4 text-base font-medium text-slate-700">
          {article.summary}
        </p>
      ) : null}

      <div className="mt-6 whitespace-pre-line leading-relaxed text-slate-800">
        {article.body || ''}
      </div>
    </main>
  );
}