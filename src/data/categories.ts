import type { Category } from "@/types";

export const CATEGORIES: Category[] = [
  { slug: "booster-boxes", name: "Booster Boxes", description: "Caixas seladas com 36 boosters e bundles para abrir à vontade." },
  { slug: "etbs", name: "Elite Trainer Boxes", description: "A caixa completa para treinadores: boosters, sleeves, dados e acessórios." },
  { slug: "tins-colecoes", name: "Tins & Coleções", description: "Tins, coleções premium e mini tins — ótimas para oferecer." },
  { slug: "singles", name: "Cartas Avulsas", description: "Singles selecionadas, com condição verificada à mão." },
  { slug: "acessorios", name: "Proteção & Acessórios", description: "Sleeves, toploaders e pastas para proteger a tua coleção." },
  { slug: "pre-reservas", name: "Pré-Reservas", description: "Garante já os próximos lançamentos ao preço de lançamento." },
];

export const NAV_LINKS = [
  { href: "/categoria/booster-boxes", label: "Booster Boxes" },
  { href: "/categoria/etbs", label: "ETBs" },
  { href: "/categoria/singles", label: "Singles" },
  { href: "/categoria/pre-reservas", label: "Pré-Reservas" },
  { href: "/categoria/acessorios", label: "Acessórios" },
];
