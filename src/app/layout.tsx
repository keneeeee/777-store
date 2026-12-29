import type { Metadata } from "next";
import "./globals.css";
import "./product.css";
import "./premium.css";

export const metadata: Metadata = {
  title: "Combo Hidrolavadora 6 en 1 + Aspiradora | 777 STORE",
  description: "Limpieza portátil con hidrolavadora y aspiradora. Compra contraentrega en Colombia.",
  metadataBase: new URL("https://777store.pages.dev"),
  openGraph: {
    title: "Hidrolavadora 6 en 1 + Aspiradora | 777 STORE",
    description: "Limpieza práctica para el hogar, vehículos y superficies.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
