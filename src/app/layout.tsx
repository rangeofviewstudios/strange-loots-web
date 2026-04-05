import type { Metadata } from "next";
import { Inter, Oswald, Bebas_Neue } from "next/font/google";
import "./globals.css";
import {
  getMusicGroupSchema,
  getClothingStoreSchema,
  getLocalBusinessSchema,
} from "@/lib/structured-data";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://strangeloots.com"),
  title: {
    default: "Strange Loots | Atlanta Music & Streetwear",
    template: "%s | Strange Loots",
  },
  description:
    "Strange Loots. Nigerian-born, Atlanta-based artist and streetwear brand. God-first. Stream music, shop exclusive clothing.",
  keywords: [
    "Strange Loots",
    "Atlanta music",
    "Atlanta streetwear",
    "Nigerian artist",
    "clothing brand",
    "Atlanta fashion",
    "hip hop",
    "rap",
    "streetwear brand",
    "God first",
  ],
  openGraph: {
    title: "Strange Loots | Atlanta Music & Streetwear",
    description:
      "Nigerian-born, Atlanta-based artist and streetwear brand. God-first. Stream music, shop exclusive clothing.",
    url: "https://strangeloots.com",
    siteName: "Strange Loots",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/toolstrange.JPEG",
        width: 1365,
        height: 2048,
        alt: "Strange Loots - Atlanta Music & Streetwear",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Strange Loots | Atlanta Music & Streetwear",
    description:
      "Nigerian-born, Atlanta-based artist and streetwear brand. God-first.",
    images: ["/toolstrange.JPEG"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://strangeloots.com",
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${oswald.variable} ${bebasNeue.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              getMusicGroupSchema(),
              getClothingStoreSchema(),
              getLocalBusinessSchema(),
            ]),
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
