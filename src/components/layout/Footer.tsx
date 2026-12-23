import Link from 'next/link';

export default function Footer() {
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '';
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '';
  const waDigits = whatsapp.replace(/\D/g, '');

  return (
    <footer className="bg-[#061A3E] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="mb-4 inline-flex h-14 items-center justify-center rounded-xl bg-white/95 px-4 shadow-xs">
            <img
              src="/logo-pratik-clean.png?v=5"
              alt="Logo officiel PRATIK"
              className="h-10 w-auto object-contain"
            />
          </div>
          <p className="text-sm leading-6 text-slate-300">
            Plateforme de commerce électronique et d’approvisionnement international reliant les clients aux produits PRATIK et aux fournisseurs partenaires.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#F5B400]">
            Navigation
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-300">
            <li><Link href="/" className="hover:text-white">Accueil</Link></li>
            <li><Link href="/boutique" className="hover:text-white">Boutique</Link></li>
            <li><Link href="/catalogue" className="hover:text-white">Catalogue</Link></li>
            <li><Link href="/partenaires" className="hover:text-white">Entreprises partenaires</Link></li>
            <li><Link href="/approvisionnement" className="hover:text-white">Approvisionnement</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#F5B400]">
            Contact
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-300">
            <li>E-mail : {email || 'À configurer'}</li>
            <li>
              {waDigits ? (
                <a
                  href={'https://wa.me/' + waDigits}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#F5B400] hover:underline"
                >
                  Discuter sur WhatsApp
                </a>
              ) : (
                <span>WhatsApp : À configurer</span>
              )}
            </li>
            <li><Link href="/contact" className="hover:text-white">Formulaire de contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#F5B400]">
            Informations légales
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-300">
            <li><Link href="/conditions" className="hover:text-white">Conditions générales</Link></li>
            <li><Link href="/confidentialite" className="hover:text-white">Politique de confidentialité</Link></li>
            <li><Link href="/mentions-legales" className="hover:text-white">Mentions légales</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-400">
        © 2026 PRATIK. Tous droits réservés. Données de démonstration affichées avant la mise en ligne officielle.
      </div>
    </footer>
  );
}

