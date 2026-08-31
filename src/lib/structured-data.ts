import {
  SITE_URL,
  SITE_NAME,
  ARTIST_NAME,
  SOCIAL_LINKS,
  STREAMING_LINKS,
} from "./constants";

const ARTIST_DESCRIPTION =
  "Strange Loots (also known as Mr. Strangeloots) is a Washington DC-born, Atlanta-based hip-hop artist with Nigerian heritage. He makes faith-driven, gospel-influenced rap and runs a streetwear clothing brand of the same name.";

const CONTACT_EMAIL = "strangeloots@gmail.com";

const SAME_AS = [
  ...SOCIAL_LINKS.map((s) => s.url),
  ...STREAMING_LINKS.map((s) => s.url),
];

export function getMusicGroupSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    "@id": `${SITE_URL}/#musicgroup`,
    name: ARTIST_NAME,
    alternateName: ["Mr. Strangeloots", "Mr.Strangeloots"],
    url: SITE_URL,
    image: `${SITE_URL}/SLlogowhite.png`,
    logo: `${SITE_URL}/SLlogowhite.png`,
    genre: ["Hip Hop", "Gospel Rap", "Christian Hip Hop", "Rap"],
    description: ARTIST_DESCRIPTION,
    foundingLocation: {
      "@type": "Place",
      name: "Washington, DC, USA",
    },
    location: {
      "@type": "Place",
      name: "Atlanta, Georgia, USA",
    },
    nationality: {
      "@type": "Country",
      name: "United States",
    },
    sameAs: SAME_AS,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "booking",
      email: CONTACT_EMAIL,
      availableLanguage: ["English"],
    },
  };
}

export function getPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Mr. Strangeloots",
    alternateName: "Strange Loots",
    url: SITE_URL,
    image: `${SITE_URL}/balcstrange.JPEG`,
    jobTitle: "Recording Artist and Clothing Designer",
    description: ARTIST_DESCRIPTION,
    birthPlace: {
      "@type": "Place",
      name: "Washington, DC, USA",
    },
    homeLocation: {
      "@type": "Place",
      name: "Atlanta, Georgia, USA",
    },
    nationality: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "Nigeria" },
    ],
    knowsAbout: [
      "Hip Hop",
      "Gospel Rap",
      "Christian Hip Hop",
      "Streetwear",
      "Fashion Design",
    ],
    sameAs: SAME_AS,
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: ARTIST_DESCRIPTION,
    inLanguage: "en-US",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: "Strange Loots Clothing",
    url: SITE_URL,
    logo: `${SITE_URL}/SLlogowhite.png`,
    image: `${SITE_URL}/SLlogowhite.png`,
    description:
      "Strange Loots is a faith-driven streetwear brand and music project founded by Mr. Strangeloots, based in Atlanta, Georgia.",
    email: CONTACT_EMAIL,
    founder: { "@id": `${SITE_URL}/#person` },
    sameAs: SAME_AS,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: CONTACT_EMAIL,
        availableLanguage: ["English"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Atlanta",
      addressRegion: "GA",
      addressCountry: "US",
    },
  };
}

export function getClothingStoreSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    "@id": `${SITE_URL}/#clothingstore`,
    name: "Strange Loots",
    url: SITE_URL,
    image: `${SITE_URL}/images/merch/merch-red-sofa.jpg`,
    description:
      "Strange Loots streetwear. Faith-driven clothing brand based in Atlanta, GA with Nigerian and DC roots.",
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
      { "@type": "Country", name: "United States" },
    ],
    priceRange: "$$",
    email: CONTACT_EMAIL,
    sameAs: SAME_AS,
  };
}

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#localbusiness`,
    name: "Strange Loots",
    url: SITE_URL,
    image: `${SITE_URL}/SLlogowhite.png`,
    description:
      "Atlanta-based music artist and streetwear brand. DC-born founder with Nigerian heritage, faith-driven values, bold fashion and gospel-influenced hip-hop.",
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
    email: CONTACT_EMAIL,
    sameAs: SAME_AS,
  };
}

export function getBreadcrumbSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Origin",
        item: `${SITE_URL}/#about`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Sound",
        item: `${SITE_URL}/#music`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Cloth",
        item: `${SITE_URL}/#merch`,
      },
    ],
  };
}

export function getAllSchemas() {
  return [
    getWebSiteSchema(),
    getOrganizationSchema(),
    getPersonSchema(),
    getMusicGroupSchema(),
    getClothingStoreSchema(),
    getLocalBusinessSchema(),
    getBreadcrumbSchema(),
  ];
}
