import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Bhadohi Carpet Centre - Handcrafted Luxury Carpets & Rugs | Bhadohi",
    template: "%s | Bhadohi Carpet Centre"
  },
  description: siteConfig.description,
  keywords: [
    "Bhadohi carpets",
    "Kashmiri silk carpets",
    "Hand-tufted wool rugs",
    "Custom carpets Bhadohi",
    "Aada-teda carpet",
    "Irregular curved carpets",
    "Wall-to-wall carpets",
    "Persian rugs India",
    "Carpet manufacturer Bhadohi",
    "Bhadohi Kaleen"
  ],
  authors: [{ name: "Bhadohi Carpet Centre" }],
  creator: "Mohammed Kaif Raza",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    title: "Bhadohi Carpet Centre - Handcrafted Luxury Carpets & Rugs",
    description: "Generations of master carpet weaving in Bhadohi. Kashmiri silk, hand-tufted wool, Persian & bespoke irregular shaped carpets at direct factory prices.",
    siteName: siteConfig.name,
    images: [
      {
        url: "/assets/img/carpet-client/carpet-1.jpg",
        width: 1200,
        height: 800,
        alt: "Bhadohi Carpet Centre Handcrafted Silk Medallion Carpet"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhadohi Carpet Centre - Handcrafted Luxury Carpets",
    description: "Authentic Kashmiri silk rugs, wool carpets & bespoke irregular shaped rugs direct from Bhadohi weavers.",
    images: ["/assets/img/carpet-client/carpet-1.jpg"]
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png"
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cal+Sans&family=Cinzel:wght@500;600;700;800&family=Golos+Text:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />

        {/* Antra Template CSS Stylesheets */}
        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/css/fontawesome.min.css" />
        <link rel="stylesheet" href="/assets/css/venobox.min.css" />
        <link rel="stylesheet" href="/assets/css/odometer.min.css" />
        <link rel="stylesheet" href="/assets/css/nice-select.css" />
        <link rel="stylesheet" href="/assets/css/carouselTicker.css" />
        <link rel="stylesheet" href="/assets/css/animation.css" />
        <link rel="stylesheet" href="/assets/css/twentytwenty.min.css" />
        <link rel="stylesheet" href="/assets/css/swiper.min.css" />
        <link rel="stylesheet" href="/assets/css/main.css" />
        <link rel="stylesheet" href="/assets/css/custom-carpet.css" />

        <JsonLd />
      </head>
      <body>
        <Header />
        <div id="antra-smooth-wrapper">
          <div id="antra-smooth-content">
            <main>{children}</main>
            <Footer />
          </div>
        </div>
        <WhatsAppFloat />
      </body>
    </html>
  );
}
