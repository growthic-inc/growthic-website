import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { siteConfig } from "@/lib/mockData";
import { FRONTEND_URL, getOrganizationJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(FRONTEND_URL),
  title: {
    default: "Growthic | Modern Growth & Brand Architecture",
    template: "%s | Growthic",
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Growthic | Modern Growth & Brand Architecture",
    description: siteConfig.description,
    url: FRONTEND_URL,
    siteName: "Growthic",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://framerusercontent.com/images/ktcimUvwboXOgQi2AvOrS6Bj760.jpg",
        width: 1200,
        height: 630,
        alt: "Growthic Brand & Distribution Architecture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Growthic | Modern Growth & Brand Architecture",
    description: siteConfig.description,
    images: ["https://framerusercontent.com/images/ktcimUvwboXOgQi2AvOrS6Bj760.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = getOrganizationJsonLd();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body suppressHydrationWarning className="min-h-screen bg-white text-[#111111] flex flex-col antialiased">
        <SmoothScroll>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
