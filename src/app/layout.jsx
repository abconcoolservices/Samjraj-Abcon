import { Nunito } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatButtons from "@/components/FloatButtons";
import { site } from "@/data/site";
import { seo, businessJsonLd, baseUrl } from "@/data/seo";

const nunito = Nunito({ subsets: ["latin"], variable: "--font-main" });

export const metadata = {
  title: { default: seo.title, template: `%s | ${site.shortName}` },
  description: seo.description,
  keywords: seo.keywords,
  applicationName: site.name,
  robots: { index: true, follow: true },
  category: "home services",
  ...(baseUrl ? { metadataBase: new URL(baseUrl) } : {}),
  openGraph: {
    url: "./", // the current page, resolved against metadataBase
    siteName: site.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#0d47b0" };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={nunito.variable}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c") }}
        />
        <div
          aria-hidden="true"
          className="scroll-progress fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-brand-400 to-brand-800"
        />
        <Navbar />
        <main className="overflow-x-clip">{children}</main>
        <Footer />
        <FloatButtons />
      </body>
    </html>
  );
}
