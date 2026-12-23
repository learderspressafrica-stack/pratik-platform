import { DEMO_CATEGORIES, DEMO_PARTNERS, DEMO_PRODUCTS } from '@/data/demoData';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { CategoryItem, ProductItem } from '@/types/pratik';

type PartnerItem = (typeof DEMO_PARTNERS)[number];
type CurrencyCode = 'XOF' | 'USD' | 'EUR';

function parseCurrency(raw: unknown): CurrencyCode {
  const val = String(raw ?? 'XOF').toUpperCase();
  if (val === 'USD' || val === 'EUR' || val === 'XOF') return val;
  return 'XOF';
}

function parseSpecs(raw: unknown): Record<string, string> {
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
      if (v !== null && v !== undefined) {
        out[String(k)] = String(v);
      }
    }
    return out;
  }
  return {};
}

export async function getCatalogData(): Promise<{
  categories: CategoryItem[];
  products: ProductItem[];
  partners: PartnerItem[];
  source: 'supabase' | 'demo';
}> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      categories: DEMO_CATEGORIES,
      products: DEMO_PRODUCTS,
      partners: DEMO_PARTNERS,
      source: 'demo',
    };
  }

  try {
    const [catRes, prodRes, partRes] = await Promise.all([
      supabase.from('categories').select('*').eq('active', true),
      supabase.from('products').select('*').eq('published', true),
      supabase.from('partners').select('*').eq('visible', true),
    ]);

    if (catRes.error || prodRes.error || partRes.error) {
      return {
        categories: DEMO_CATEGORIES,
        products: DEMO_PRODUCTS,
        partners: DEMO_PARTNERS,
        source: 'demo',
      };
    }

    const categories: CategoryItem[] =
      catRes.data && catRes.data.length > 0
        ? catRes.data.map((c) => ({
            id: String(c.id),
            name: String(c.name ?? ''),
            slug: String(c.slug ?? ''),
            description: String(c.description ?? ''),
            active: Boolean(c.active ?? true),
          }))
        : DEMO_CATEGORIES;

    const products: ProductItem[] =
      prodRes.data && prodRes.data.length > 0
        ? prodRes.data.map((p) => {
            const rawPrice = p.price;
            const parsedPrice =
              typeof rawPrice === 'number'
                ? rawPrice
                : typeof rawPrice === 'string' && rawPrice.trim() !== '' && !Number.isNaN(Number(rawPrice))
                  ? Number(rawPrice)
                  : null;

            return {
              id: String(p.id),
              name: String(p.name ?? ''),
              slug: String(p.slug ?? ''),
              sku: String(p.sku ?? ''),
              type: p.type === 'partner_supplier' ? 'partner_supplier' : 'pratik_direct',
              categorySlug: String(p.category_slug ?? p.categorySlug ?? 'general'),
              shortDescription: String(p.short_description ?? p.shortDescription ?? ''),
              description: String(p.description ?? ''),
              price: parsedPrice,
              currency: parseCurrency(p.currency),
              priceNote: p.price_note ? String(p.price_note) : undefined,
              stockQuantity:
                typeof p.stock_quantity === 'number' ? p.stock_quantity : undefined,
              minOrderQty:
                typeof p.min_order_qty === 'number' ? p.min_order_qty : undefined,
              supplierName: String(p.supplier_name ?? p.supplierName ?? 'PRATIK'),
              origin: String(p.origin ?? 'International'),
              specs: parseSpecs(p.specs),
              published: Boolean(p.published ?? true),
              isDemo: Boolean(p.is_demo ?? p.isDemo ?? false),
            };
          })
        : DEMO_PRODUCTS;

    const partners: PartnerItem[] =
      partRes.data && partRes.data.length > 0
        ? partRes.data.map((pt) => ({
            id: String(pt.id),
            name: String(pt.name ?? ''),
            country: String(pt.country ?? ''),
            sector: String(pt.sector ?? ''),
            description: String(pt.description ?? ''),
            verifiedDocsNote: String(pt.verified_docs_note ?? pt.verifiedDocsNote ?? ''),
            visible: Boolean(pt.visible ?? true),
            isDemo: Boolean(pt.is_demo ?? pt.isDemo ?? false),
          }))
        : DEMO_PARTNERS;

    return { categories, products, partners, source: 'supabase' };
  } catch {
    return {
      categories: DEMO_CATEGORIES,
      products: DEMO_PRODUCTS,
      partners: DEMO_PARTNERS,
      source: 'demo',
    };
  }
}

