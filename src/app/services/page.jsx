import ServicesHero from "@/components/ServicesHero";
import Services from "@/components/Services";
import Symptoms from "@/components/Symptoms";
import ProcessSteps from "@/components/ProcessSteps";
import Brands from "@/components/Brands";
import BookCta from "@/components/BookCta";

export const metadata = {
  title: "AC Services in Bandra West, Mumbai",
  description: "AC jet cleaning, gas filling, PCB & leakage repair, installation and shifting for all brands in Bandra, Mumbai. Same-day doorstep service.",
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
