import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bertoldi Creators Club — Postulate",
  description: "Sumate a nuestra red de creadores de contenido beauty. Mostrá productos reales, rutinas reales.",
  openGraph: {
    title: "Bertoldi Creators Club",
    description: "Creadores de contenido beauty para Bertoldi.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="grain-overlay">{children}</body>
    </html>
  );
}
