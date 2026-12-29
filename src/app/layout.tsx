import type { Metadata } from "next";
import "./art.css";

export const metadata: Metadata = {
  title: "Combo Hidrolavadora 6 en 1 + Aspiradora | 777 STORE",
  description: "Limpieza portátil para casa y vehículos. Compra contraentrega en Colombia.",
  metadataBase: new URL("https://777store.pages.dev"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
