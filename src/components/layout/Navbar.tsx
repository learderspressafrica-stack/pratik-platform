'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Search, ShoppingCart, User } from 'lucide-react';

const NAV_LINKS = [
  { href: '/', label: 'Accueil' },
  { href: '/boutique', label: 'Boutique' },
  { href: '/catalogue', label: 'Catalogue' },
  { href: '/partenaires', label: 'Partenaires' },
  { href: '/approvisionnement', label: 'Approvisionnement' },
  { href: '/a-propos', label: 'À propos' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <img src="/logo-pratik-clean.png?v=5" alt="Logo officiel PRATIK" className="h-11 w-auto object-contain sm:h-12" />
          </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-700 transition hover:text-[#0B2D6B]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <form action="/catalogue" className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              name="q"
              type="search"
              placeholder="Rechercher un produit..."
              className="w-44 rounded-full border border-slate-200 bg-[#F4F6FA] py-2 pl-9 pr-3 text-sm text-slate-900 outline-none transition focus:border-[#0B2D6B] focus:bg-white lg:w-52"
            />
          </form>

          <Link
            href="/compte"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-800 transition hover:border-[#0B2D6B] hover:text-[#0B2D6B]"
          >
            <User className="h-4 w-4" />
            <span>Connexion</span>
          </Link>

          <Link
            href="/panier"
            aria-label="Voir le panier"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0B2D6B] text-white transition hover:bg-[#061A3E]"
          >
            <ShoppingCart className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-800 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <form action="/catalogue" className="relative mb-4">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              name="q"
              type="search"
              placeholder="Rechercher un produit..."
              className="w-full rounded-full border border-slate-200 bg-[#F4F6FA] py-2.5 pl-9 pr-4 text-sm text-slate-900 outline-none"
            />
          </form>

          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-[#F4F6FA]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 flex gap-3 border-t border-slate-100 pt-4">
            <Link
              href="/compte"
              onClick={() => setMobileOpen(false)}
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#0B2D6B] py-2.5 text-sm font-semibold text-[#0B2D6B]"
            >
              <User className="h-4 w-4" />
              Connexion
            </Link>
            <Link
              href="/panier"
              onClick={() => setMobileOpen(false)}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0B2D6B] py-2.5 text-sm font-semibold text-white"
            >
              <ShoppingCart className="h-4 w-4" />
              Panier
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

