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
  images: string[];
  videoUrl: string;
  stock: number;
};

export const products: Product[] = [
  {
    id: 2013138,
    name: "Combo Hidrolavadora 6 en 1 + Aspiradora",
    shortName: "Hidrolavadora 6 en 1 + Aspiradora",
    category: "Herramientas",
    price: 129900,
    oldPrice: 169900,
    badge: "Combo completo",
    accent: "orange",
    description: "Lava, limpia y aspira con un solo combo práctico. Incluye la hidrolavadora portátil con boquillas, dos baterías y una aspiradora portátil recargable.",
    features: ["6 boquillas", "2 baterías", "Aspiradora portátil"],
    drops: ["Limpieza del hogar", "Limpieza de vehículos", "Herramienta portátil"],
    image: "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2013138/177990538017520315803%20copia.jpg",
    images: [
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2013138/1779905380Hc45bf04871914a0fb3e18579d73dc066W.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2013138/177990538017520315803%20copia.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2013138/177990538317520315818.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2013138/177990538017520315803.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2013138/1779905380Hc45bf04871914a0fb3e18579d73dc066W.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2013138/177990538017520315805.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2013138/1779905380Hc16727c15f2c4b8aade5b4e68d1b307er.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2013138/1779905380Ha50aead88b8d444698d66f378d56dfdde.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2013138/177990538017520315802.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2013138/177990538017520315801.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2013138/1779905380Hdcaf9840a8c94915ab380a28716450340.jpg",
    ],
    videoUrl: "",
    stock: 460,
  },
];

export const formatCOP = (price: number) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(price);
