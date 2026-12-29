import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "777 STORE | Tecnología que sí vale la pena",
  description: "Productos tecnológicos innovadores para Colombia. Pago seguro, envío rápido y soporte por WhatsApp.",
  metadataBase: new URL("https://777store.pages.dev"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
