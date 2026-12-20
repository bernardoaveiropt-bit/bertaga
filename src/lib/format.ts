const eur = new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR" });
export const formatEUR = (value: number) => eur.format(value);
export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("pt-PT", { day: "numeric", month: "long", year: "numeric" });
export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
