import { isSupabaseConfigured, supabase } from '@/lib/supabase';

export type AnalyticsEventType =
  | 'page_view'
  | 'product_view'
  | 'quote_started'
  | 'quote_submitted'
  | 'comment_started'
  | 'comment_submitted';

export async function trackEvent(
  eventType: AnalyticsEventType,
  meta?: { path?: string; slug?: string; label?: string }
): Promise<void> {
  if (typeof window === 'undefined') return;

  const payload = {
    event_type: eventType,
    path: meta?.path ?? window.location.pathname,
    target_slug: meta?.slug ?? null,
    label: meta?.label ?? null,
  };

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('site_events').insert(payload);
    if (!error) return;
  }

  // Repli local si la table n'est pas encore créée
  try {
    const key = 'pratik_local_events';
    const current = JSON.parse(window.localStorage.getItem(key) || '[]');
    current.push({ ...payload, created_at: new Date().toISOString() });
    window.localStorage.setItem(key, JSON.stringify(current.slice(-200)));
  } catch {
    // ignorer
  }
}
