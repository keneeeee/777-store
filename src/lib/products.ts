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
};

export const products: Product[] = [
  {
    id: 1,
    name: "ProyectaGo Mini",
    shortName: "Mini proyectora",
    category: "Entretenimiento",
    price: 289900,
    oldPrice: 389900,
    badge: "Más vendido",
    accent: "cyan",
    description: "Convierte cualquier pared en tu sala de cine personal con una imagen nítida y conexión inalámbrica.",
    features: ["Full HD", "Wi-Fi", "Altavoz integrado"],
    drops: ["Cine portátil", "Contenido de entretenimiento", "Streaming"],
  },
  {
    id: 2,
    name: "AuraPods Max",
    shortName: "Audífonos de conducción",
    category: "Audio",
    price: 219900,
    oldPrice: 299900,
    badge: "Nuevo",
    accent: "violet",
    description: "Escucha tus entrenamientos sin perder conciencia del entorno con audio abierto y diseño ultraligero.",
    features: ["8 h de batería", "IPX5", "Bluetooth 5.3"],
    drops: ["Running", "Oficina", "Ejercicio seguro"],
  },
  {
    id: 3,
    name: "Magnetix 5 en 1",
    shortName: "Cargador magnético",
    category: "Movilidad",
    price: 179900,
    oldPrice: 249900,
    badge: "Oferta limitada",
    accent: "lime",
    description: "Una estación plegable para cargar celular, reloj y audífonos mientras reduces el desorden.",
    features: ["Carga 15W", "Plegable", "3 dispositivos"],
    drops: ["Viajes", "Setup limpio", "Tecnología diaria"],
  },
];

export const formatCOP = (price: number) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(price);
