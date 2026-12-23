import { isSupabaseConfigured, supabase } from '@/lib/supabase';

export interface QuotePayload {
  fullName: string;
  companyName?: string;
  email: string;
  phone?: string;
  productInterest?: string;
  quantity?: number;
  message: string;
}

export async function submitQuoteRequest(payload: QuotePayload): Promise<{
  ok: boolean;
  storage: 'supabase' | 'local';
  error?: string;
}> {
  const row = {
    full_name: payload.fullName.trim(),
    company_name: payload.companyName?.trim() || null,
    email: payload.email.trim(),
    phone: payload.phone?.trim() || null,
    product_interest: payload.productInterest?.trim() || null,
    quantity: payload.quantity ?? 1,
    message: payload.message.trim(),
  };

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('quotes').insert(row);
    if (!error) {
      return { ok: true, storage: 'supabase' };
    }
  }

  // Repli local si Supabase n'est pas encore prêt ou si RLS bloque l'insert anonyme
  if (typeof window !== 'undefined') {
    const key = 'pratik_pending_quotes';
    const existing = JSON.parse(window.localStorage.getItem(key) || '[]');
    existing.push({ ...row, created_at: new Date().toISOString() });
    window.localStorage.setItem(key, JSON.stringify(existing));
    return { ok: true, storage: 'local' };
  }

  return { ok: false, storage: 'local', error: 'Envoi impossible' };
}
