import type { Metadata, Viewport } from "next";
import { Comfortaa, Figtree } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { organizationAndWebsiteSchema } from "@/lib/schema";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, getSiteUrl } from "@/lib/site";

const UMAMI_WEBSITE_ID = "c2d72767-77ec-443b-b374-aa3bb4972e8b";

const comfortaa = Comfortaa({ subsets: ["latin"], variable: "--font-comfortaa", weight: ["700"] });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: { default: DEFAULT_TITLE, template: "%s" },
  description: DEFAULT_DESCRIPTION,
  applicationName: "meinumzugsrechner.de",
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "meinumzugsrechner.de",
    images: [{ url: "/og-image.png", width: 1199, height: 627, alt: "meinumzugsrechner.de: Umzugskosten berechnen ohne Datenweitergabe" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0076B3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${figtree.variable} ${comfortaa.variable}`}>
      <head>
        <Script
          defer
          src="https://stats.360-ai.org/script.js"
          data-website-id={UMAMI_WEBSITE_ID}
          data-domains="meinumzugsrechner.de,www.meinumzugsrechner.de"
          data-do-not-track="true"
          data-exclude-search="true"
          data-exclude-hash="true"
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-screen bg-white font-sans antialiased">
        <JsonLd id="ld-global-org-website" data={organizationAndWebsiteSchema()} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

