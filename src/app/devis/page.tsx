'use client';

import { FormEvent, useState } from 'react';
import { CheckCircle2, FileText } from 'lucide-react';

const QUOTE_STATUSES = [
  'Nouvelle demande',
  'En cours de traitement',
  'Fournisseur contacte',
  'Devis en preparation',
  'Devis envoye',
  'Accepte',
  'Refuse',
  'Termine',
];

export default function DevisPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [productLabel, setProductLabel] = useState('');
  const [quantity, setQuantity] = useState('10');
  const [details, setDetails] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#F5B400]/20 px-3 py-1 text-xs font-semibold text-[#061A3E]">
          <FileText className="h-3.5 w-3.5" />
          Devis & Approvisionnement sur demande
        </span>
        <h1 className="mt-3 text-3xl font-bold text-[#0B2D6B]">Soumettre une demande de devis</h1>
        <p className="mt-2 text-sm text-slate-600">
          Décrivez le produit souhaité, la quantité et votre pays de destination. Notre équipe étudiera la faisabilité auprès des fournisseurs.
        </p>
      </div>

      {submitted ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950">
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="h-5 w-5 text-emerald-700" />
            Demande enregistrée (mode local / démonstration)
          </div>
          <p className="mt-2 text-sm">
            Merci {name || 'cher client'}. Votre demande pour <strong>{productLabel || 'un produit sur mesure'}</strong> (qté : {quantity}) à destination de <strong>{country || 'non précisé'}</strong> est prête à être reliée à Supabase.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-4 rounded-full bg-[#0B2D6B] px-5 py-2 text-sm font-semibold text-white"
          >
            Nouvelle demande
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Nom complet / Entreprise *</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B2D6B]"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">E-mail professionnel *</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B2D6B]"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium text-slate-700">Produit ou référence souhaitée *</label>
              <input
                required
                value={productLabel}
                onChange={(e) => setProductLabel(e.target.value)}
                placeholder="Ex. Onduleur solaire hybride ou recherche sur mesure"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B2D6B]"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Quantité *</label>
              <input
                required
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B2D6B]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Pays de destination *</label>
            <input
              required
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="Ex. Burkina Faso, Côte d'Ivoire, Sénégal..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B2D6B]"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Spécifications & besoins *</label>
            <textarea
              required
              rows={4}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Tension, normes, conditionnement, contraintes de livraison..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B2D6B]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-[#0B2D6B] py-3 text-sm font-bold text-white hover:bg-[#061A3E]"
          >
            Envoyer la demande de devis
          </button>

          <p className="text-xs text-slate-500">
            Workflow de suivi prévu : {QUOTE_STATUSES.join(' -> ')}.
          </p>
        </form>
      )}
    </div>
  );
}
