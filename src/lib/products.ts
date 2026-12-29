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
    id: 2230143,
    name: "Cepillo Alisador Iónico Para Cabello",
    shortName: "Cepillo alisador iónico",
    category: "Belleza",
    price: 36000,
    oldPrice: 45900,
    badge: "Oferta especial",
    accent: "pink",
    description: "Un cepillo sencillo para peinar, alisar y quitar el frizz mientras te arreglas. Diseño práctico para el uso diario.",
    features: ["Cabello más liso", "Diseño práctico", "Uso sencillo"],
    drops: ["Alisado diario", "Cabello sin frizz", "Estilo rápido"],
    image: "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2230143/8822ade1-d7a6-43dc-b45e-ffcd42276d30.png",
    stock: 210,
  },
];

export const formatCOP = (price: number) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(price);
