import { baseUrl } from "@/data/seo";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(baseUrl ? { host: baseUrl, sitemap: `${baseUrl}/sitemap.xml` } : {}),
  };
}
