import { site } from "@/data/site";
import { services } from "@/data/services";

// Needs `site.url` (the live domain); stays empty until it is set.
export default function sitemap() {
  if (!site.url) return [];
  const pages = ["", "/services", "/amc-plans", "/about", "/faqs", "/contact", ...services.map((s) => `/services/${s.slug}`)];
  return pages.map((p) => ({
    url: `${site.url}${p}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p.startsWith("/services/") ? 0.8 : 0.7,
  }));
}
