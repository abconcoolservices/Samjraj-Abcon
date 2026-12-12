import { site, mapsUrl } from "./site";
import { services } from "./services";

export const seo = {
  title: "Samraj Abcon | AC Service, Repair & Installation in Bandra West, Mumbai",
  description:
    "All brand AC service at your doorstep in Bandra West, Mumbai: jet cleaning, gas filling, PCB repair, installation, shifting & AMC plans. Same-day service. Call 7081129816.",
  keywords: [
    "Samraj Abcon",
    "AC service Bandra West",
    "AC repair Mumbai",
    "AC installation Mumbai",
    "AC gas filling Bandra",
    "AC jet cleaning Mumbai",
    "AC AMC Mumbai",
    "split AC service",
    "window AC repair",
    ...site.nearbyAreas.map((a) => `AC service ${a}`),
  ],
};

export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  name: site.name,
  description: seo.description,
  telephone: [`+91${site.phone}`, `+91${site.phone2}`],
  email: site.email,
  ...(site.url ? { url: site.url } : {}),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: `${site.address.area}, ${site.address.city}`,
    addressRegion: site.address.state,
    postalCode: site.address.pincode,
    addressCountry: "IN",
  },
  areaServed: [site.address.area, ...site.nearbyAreas].map((a) => ({ "@type": "Place", name: `${a}, Mumbai` })),
  hasMap: mapsUrl,
  sameAs: [site.googleUrl, site.facebookUrl],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "AC Services",
    itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title } })),
  },
};
