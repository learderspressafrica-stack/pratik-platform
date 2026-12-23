export type ProductType = 'pratik_direct' | 'partner_supplier';

export type QuoteStatus =
  | 'Nouvelle demande'
  | 'En cours de traitement'
  | 'Fournisseur contacte'
  | 'Devis en preparation'
  | 'Devis envoye'
  | 'Accepte'
  | 'Refuse'
  | 'Termine';

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  active: boolean;
}

export interface ProductItem {
  id: string;
  sku: string;
  name: string;
  slug: string;
  type: ProductType;
  categorySlug: string;
  shortDescription: string;
  description: string;
  price: number | null;
  currency: 'XOF' | 'USD' | 'EUR';
  priceNote?: string;
  stockQuantity: number | null;
  minOrderQty?: number;
  origin: string;
  supplierName: string;
  leadTimeNote?: string;
  specs: Record<string, string>;
  isDemo: boolean;
  published: boolean;
}

export interface PartnerCompany {
  id: string;
  name: string;
  country: string;
  sector: string;
  description: string;
  verifiedDocsNote: string;
  isDemo: boolean;
  visible: boolean;
}
