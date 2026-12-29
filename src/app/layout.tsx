import type { Metadata } from "next";
import "./globals.css";
import "./product.css";

export const metadata: Metadata = {
  title: "Cepillo Alisador Iónico | 777 STORE",
  description: "Pelo liso y fácil de peinar con el cepillo alisador iónico. Compra contraentrega en Colombia.",
  metadataBase: new URL("https://777store.pages.dev"),
  openGraph: {
    title: "Cepillo Alisador Iónico | 777 STORE",
    description: "Pelo listo en menos tiempo. Compra contraentrega.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
