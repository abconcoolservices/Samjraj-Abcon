import ServicesHero from "@/components/ServicesHero";
import Services from "@/components/Services";
import Symptoms from "@/components/Symptoms";
import ProcessSteps from "@/components/ProcessSteps";
import Brands from "@/components/Brands";
import BookCta from "@/components/BookCta";

export const metadata = {
  title: "AC Services in Bandra West, Mumbai",
  description: "AC cleaning, gas filling, repair, installation, VRV/ductable and cassette AC service for all brands in Bandra & BKC, Mumbai. Same-day visits.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <Services heading={false} />
      <Symptoms />
      <ProcessSteps />
      <Brands />
      <BookCta />
    </>
  );
}
