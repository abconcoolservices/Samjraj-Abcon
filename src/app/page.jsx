import Hero from "@/components/Hero";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Highlights from "@/components/Highlights";
import Services from "@/components/Services";
import Brands from "@/components/Brands";
import WhyChoose from "@/components/WhyChoose";
import AmcBanner from "@/components/AmcBanner";
import Faqs from "@/components/Faqs";
import BookCta from "@/components/BookCta";
import Contact from "@/components/Contact";
import { seo } from "@/data/seo";

// the home page keeps the full title (no "| Samraj AC Service" suffix)
export const metadata = { title: { absolute: seo.title }, alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <ScrollReveal />
      {/* phones: hero + highlights fill exactly one screen below the navbar */}
      <div className="flex flex-col max-lg:min-h-[calc(100svh-69px)] max-lg:bg-gradient-to-b max-lg:from-white max-lg:via-[#e3f0fd] max-lg:to-[#d4e8fd]">
        <Hero />
        <Highlights />
      </div>
      <Services />
      <Brands />
      <WhyChoose />
      <AmcBanner />
      <Faqs />
      <BookCta />
      <Contact />
    </>
  );
}
