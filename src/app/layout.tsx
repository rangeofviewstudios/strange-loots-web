import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { getAllSchemas } from "@/lib/structured-data";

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

const SITE_DESCRIPTION =
  "Strange Loots (Mr. Strangeloots) is a Washington DC-born, Atlanta-based hip-hop artist with Nigerian heritage. Faith-driven gospel rap and streetwear clothing. Stream the music and shop the cloth.";

export const metadata: Metadata = {
  metadataBase: new URL("https://strangeloots.com"),
  title: {
    default: "Strange Loots | Mr. Strangeloots — Faith-Driven Hip-Hop & Streetwear",
    template: "%s | Strange Loots",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Strange Loots",
  authors: [{ name: "Mr. Strangeloots", url: "https://strangeloots.com" }],
  creator: "Mr. Strangeloots",
  publisher: "Strange Loots",
  keywords: [
    "Strange Loots",
    "Mr. Strangeloots",
    "Mr Strangeloots",
    "Atlanta hip hop",
    "gospel rap",
    "Christian hip hop",
    "faith driven rap",
    "Nigerian American rapper",
    "DC born rapper",
    "Atlanta streetwear",
    "faith driven clothing",
    "Strange Loots clothing",
    "Strange Loots merch",
    "God first rap",
  ],
  category: "music",
  openGraph: {
    type: "website",
    title: "Strange Loots | Mr. Strangeloots — Faith-Driven Hip-Hop & Streetwear",
    description: SITE_DESCRIPTION,
    url: "https://strangeloots.com",
    siteName: "Strange Loots",
    locale: "en_US",
    images: [
      {
        url: "/SLlogowhite.png",
        width: 1200,
        height: 630,
        alt: "Strange Loots — Mr. Strangeloots logo",
      },
      {
        url: "/toolstrange.JPEG",
        width: 1365,
        height: 2048,
        alt: "Mr. Strangeloots portrait",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Strange Loots | Mr. Strangeloots",
    description: SITE_DESCRIPTION,
    site: "@mrstrangeloots",
    creator: "@mrstrangeloots",
    images: ["/SLlogowhite.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://strangeloots.com",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  other: {
    "apple-mobile-web-app-title": "Strange Loots",
  },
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
            __html: JSON.stringify(getAllSchemas()),
          }}
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
