import { SITE_URL, ARTIST_NAME } from "./constants";

export function getMusicGroupSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: ARTIST_NAME,
    url: SITE_URL,
    genre: ["Hip Hop", "Rap", "R&B"],
    nationality: {
      "@type": "Country",
      name: "Nigeria",
    },
    foundingLocation: {
      "@type": "Place",
      name: "Atlanta, Georgia",
    },
    description:
      "Strange Loots is a Nigerian-born, Atlanta-based music artist and streetwear brand founder. God-first, creating bold music and fashion.",
    sameAs: [
      "https://www.youtube.com/watch?v=buZtbo9VLMo",
    ],
  };
}

export function getClothingStoreSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: "Strange Loots",
    url: SITE_URL,
    description:
      "Strange Loots streetwear. Bold, faith-driven clothing brand based in Atlanta, GA. Nigerian-rooted fashion with an edge.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Atlanta",
      addressRegion: "GA",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 33.749,
      longitude: -84.388,
    },
    areaServed: {
      "@type": "Place",
      name: "Atlanta, GA",
    },
    priceRange: "$$",
  };
}

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Strange Loots",
    url: SITE_URL,
    description:
      "Atlanta-based music artist and streetwear brand. Nigerian roots, god-first values, bold fashion and music.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Atlanta",
      addressRegion: "GA",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 33.749,
      longitude: -84.388,
    },
    areaServed: [
      { "@type": "City", name: "Atlanta" },
      { "@type": "State", name: "Georgia" },
    ],
  };
}
