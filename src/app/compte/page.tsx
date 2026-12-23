'use client';

import { FormEvent, useState } from 'react';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

export default function ComptePage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMessage(null);
    if (!isSupabaseConfigured || !supabase) {
      setMessage('Supabase n’est pas encore configuré (.env.local). Ajoutez NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_ANON_KEY.');
      return;
    }
    setLoading(true);
    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setMessage('Connexion réussie.');
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setMessage('Compte créé. Vérifiez votre boîte e-mail pour confirmer.');
      }
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Erreur d’authentification.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs">
        <h1 className="text-2xl font-bold text-[#0B2D6B]">Espace Client PRATIK</h1>
        <p className="mt-1 text-sm text-slate-600">
          Suivez vos commandes, vos demandes de devis, vos favoris et vos adresses.
        </p>

        <div className="mt-5 grid grid-cols-2 rounded-xl bg-[#F4F6FA] p-1 text-sm font-semibold">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`rounded-lg py-2 ${mode === 'login' ? 'bg-[#0B2D6B] text-white' : 'text-slate-600'}`}
          >
            Connexion
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`rounded-lg py-2 ${mode === 'register' ? 'bg-[#0B2D6B] text-white' : 'text-slate-600'}`}
          >
            Inscription
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">E-mail</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B2D6B]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">Mot de passe</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B2D6B]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#0B2D6B] py-3 text-sm font-bold text-white hover:bg-[#061A3E] disabled:opacity-60"
          >
            {loading ? 'Traitement...' : mode === 'login' ? 'Se connecter' : 'Créer un compte'}
          </button>
        </form>

        {message && (
          <div className="mt-4 rounded-xl bg-[#F4F6FA] p-3 text-xs text-slate-800">{message}</div>
        )}
      </div>
    </div>
  );
}
