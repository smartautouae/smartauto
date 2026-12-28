const SITE_URL = "https://www.smartautouae.ae";

type Branch = {
  slug: string;
  name: string;
  phone: string;
  streetAddress: string;
  addressLocality: "Dubai" | "Sharjah";
  addressRegion: string;
  latitude: number;
  longitude: number;
  sameAsMaps: string;
};

const BRANCHES: Branch[] = [
  {
    slug: "motorcity",
    name: "Smart Auto UAE – MotorCity, Dubai",
    phone: "+971567269666",
    streetAddress: "First Avenue Mall, Basement Pink Parking, Tourin Boulevard Road, Motor City",
    addressLocality: "Dubai",
    addressRegion: "Dubai",
    latitude: 25.0473844,
    longitude: 55.2437101,
    sameAsMaps: "https://maps.google.com/maps?cid=8335409308100544381",
  },
  {
    slug: "al-quoz",
    name: "Smart Auto UAE – Al Quoz, Dubai",
    phone: "+971567269666",
    streetAddress: "D16 Road, Al Quoz 4, Warehouse 6, behind JOTUN Warehouse",
    addressLocality: "Dubai",
    addressRegion: "Dubai",
    latitude: 25.1093238,
    longitude: 55.2246778,
    sameAsMaps: "https://maps.google.com/maps?cid=11117077136779909086",
  },
  {
    slug: "mirdif",
    name: "Smart Auto UAE – Mirdif, Dubai",
    phone: "+971557823731",
    streetAddress: "Uptown Mall, Algeria 47 Street, Basement Parking, near Spinneys & Apple Parking, Mirdif",
    addressLocality: "Dubai",
    addressRegion: "Dubai",
    latitude: 25.2239298,
    longitude: 55.4243796,
    sameAsMaps: "https://maps.google.com/maps?cid=3503064169519479874",
  },
  {
    slug: "sharjah",
    name: "Smart Auto UAE – Sharjah, Central Mall",
    phone: "+971564255770",
    streetAddress: "Central Mall, Basement Level 1, Samnan, Halwan",
    addressLocality: "Sharjah",
    addressRegion: "Sharjah",
    latitude: 25.3393918,
    longitude: 55.4172127,
    sameAsMaps: "https://maps.google.com/maps?cid=12443821482880628834",
  },
];

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function branchEntities(): Record<string, unknown>[] {
  return BRANCHES.map((b) => ({
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${SITE_URL}/branches#${b.slug}`,
    name: b.name,
    url: `${SITE_URL}/branches`,
    image: `${SITE_URL}/images/og/branches.webp`,
    telephone: b.phone,
    email: "info@smartautouae.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: b.streetAddress,
      addressLocality: b.addressLocality,
      addressRegion: b.addressRegion,
      addressCountry: "AE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: b.latitude,
      longitude: b.longitude,
    },
    openingHoursSpecification: DAYS.map((dayOfWeek) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek,
      opens: "11:00",
      closes: "21:00",
    })),
    openingHours: "Mo-Su 11:00-21:00",
    sameAs: [b.sameAsMaps, "https://instagram.com/smartautouae"],
  }));
}

export function serviceSchema({
  name,
  description,
  url,
  image,
}: {
  name: string;
  description: string;
  url: string;
  image?: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    ...(image ? { image } : {}),
    provider: {
      "@type": "AutoRepair",
      name: "Smart Auto UAE",
      url: SITE_URL,
    },
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "City", name: "Sharjah" },
    ],
  };
}

export function faqSchema(items: { q: string; a: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function JsonLd({ data }: { data: unknown }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
