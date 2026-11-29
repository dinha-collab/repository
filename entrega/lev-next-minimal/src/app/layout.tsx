import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./minimal.css";

export const metadata: Metadata = {
  title: "Seja um Revendedor Lev",
  description:
    "Revenda a marca líder em e-bikes no Brasil. Portfólio completo, peças, oficina autorizada e suporte da Lev em todas as etapas do seu negócio.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#06563E" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Gabarito:wght@400..900&family=Geologica:wght@300..700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
