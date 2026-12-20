export type CategorySlug = "booster-boxes" | "etbs" | "tins-colecoes" | "singles" | "acessorios";
export type Language = "Inglês" | "Português" | "Japonês";
export type Availability = "em-stock" | "pre-reserva" | "esgotado";
export type Rarity = "Illustration Rare" | "Special Illustration Rare" | "Secret Rare" | "Ultra Rare" | "Rare Holo";
export type Condition = "NM" | "LP" | "MP";
export type ArtVariant = "box" | "etb" | "bundle" | "tin" | "card" | "sleeves" | "toploader" | "binder";

export interface SingleInfo {
  cardNumber: string;
  pokemon: string;
  rarity: Rarity;
  condition: Condition;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: CategorySlug;
  language: Language | null; // acessórios não têm idioma
  set: string | null;
  price: number;
  compareAtPrice?: number;
  availability: Availability;
  isNew?: boolean;
  bestSeller?: boolean;
  releaseDate: string; // ISO
  stock: number;
  shortDescription: string;
  description: string;
  contents?: string[];
  single?: SingleInfo;
  art: { variant: ArtVariant; from: string; to: string; label: string; /** Foto real opcional, ex: "/produtos/etb-surging-sparks.jpg" (ficheiro em public/produtos). */ image?: string };
}

export interface Category {
  slug: CategorySlug | "pre-reservas";
  name: string;
  description: string;
}

export interface CartLine {
  productId: string;
  quantity: number;
}
