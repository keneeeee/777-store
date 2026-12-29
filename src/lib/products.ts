export type Product = {
  id: number;
  name: string;
  shortName: string;
  category: string;
  price: number;
  oldPrice: number;
  badge: string;
  accent: string;
  description: string;
  features: string[];
  drops: string[];
  image: string;
  stock: number;
};

export const products: Product[] = [
  {
    id: 2123218,
    name: "Cepillo Alisador Iónico Para Cabello",
    shortName: "Alisado rápido con tecnología iónica",
    category: "Belleza",
    price: 69900,
    oldPrice: 79900,
    badge: "Más vendido",
    accent: "pink",
    description: "Alisa, desenreda y da brillo a tu cabello desde la raíz hasta las puntas con una sola herramienta ligera y fácil de usar.",
    features: ["Tecnología iónica", "Calentamiento rápido", "Puntas suavizadas"],
    drops: ["Alisado diario", "Cabello sin frizz", "Resultado de salón"],
    image: "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2123218/a8ea5b65-ed18-47e4-a283-7af5b1629285.png",
    stock: 1077,
  },
];

export const formatCOP = (price: number) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(price);
