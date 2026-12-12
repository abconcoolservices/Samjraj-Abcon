import { baseUrl } from "@/data/seo";
import { services } from "@/data/services";

// Needs the live domain (see `baseUrl` in data/seo.js); stays empty without it.
export default function sitemap() {
  if (!baseUrl) return [];
  const pages = ["", "/services", "/amc-plans", "/about", "/faqs", "/contact", ...services.map((s) => `/services/${s.slug}`)];
  return pages.map((p) => ({
    url: `${baseUrl}${p}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p.startsWith("/services/") ? 0.8 : 0.7,
  }));
}
