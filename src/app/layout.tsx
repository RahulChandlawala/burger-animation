import type { Metadata, Viewport } from "next";
import { Archivo, Barlow_Condensed, Source_Sans_3 } from "next/font/google";
import { site } from "@/lib/site";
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
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "burger bar",
    "smash burgers",
    "burger menu",
    "fries and shakes",
    "PILED",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: site.color,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // Lets route changes jump straight to the top despite smooth scrolling.
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${barlow.variable} ${sourceSans.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
