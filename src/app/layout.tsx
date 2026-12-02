import type { Metadata } from "next";
import { Archivo, Barlow_Condensed, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-display",
  weight: ["800", "900"],
  subsets: ["latin"],
});

const barlow = Barlow_Condensed({
  variable: "--font-condensed",
  weight: ["600", "700", "800"],
  subsets: ["latin"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PILED — Burger Bar",
  description: "Griddle-pressed burgers, piled high.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${barlow.variable} ${sourceSans.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
