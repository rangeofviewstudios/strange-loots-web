import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import {
  getMusicGroupSchema,
  getClothingStoreSchema,
  getLocalBusinessSchema,
} from "@/lib/structured-data";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = localFont({
  src: "../../public/FONTS/Fraunces/Fraunces-VariableFont_SOFT,WONK,opsz,wght.ttf",
  variable: "--font-fraunces",
  display: "swap",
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
      className={`${workSans.variable} ${fraunces.variable}`}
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
