import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, La_Belle_Aurore, Spectral } from "next/font/google";
import "./globals.css";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
});

const spectral = Spectral({
  variable: "--font-spectral",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

const mano = La_Belle_Aurore({
  variable: "--font-mano",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Ascua · Fuegos y barra de autor en Rosario",
  description:
    "Cocina de fuegos y barra de autor en Pichincha, Rosario. Reservá tu mesa escribiendo en el libro de la casa. Sitio de muestra: Ascua es un restaurante ficticio.",
};

export const viewport: Viewport = {
  themeColor: "#0b2017",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-AR" className={`${bodoni.variable} ${spectral.variable} ${mano.variable}`}>
      <body className="min-h-screen bg-tela font-texto text-tiza antialiased">{children}</body>
    </html>
  );
}
