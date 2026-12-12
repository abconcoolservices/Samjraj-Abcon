import Image from "next/image";
import { CalendarCheck, Cog, Phone, ShieldCheck, Zap } from "lucide-react";
import { images } from "@/data/images";
import { telLink, whatsappLink, messages } from "@/data/site";

const features = [
  { icon: Cog, title: "Trusted Team", text: "Verified & Skilled" },
  { icon: Zap, title: "Quick Service", text: "Same-Day Visit" },
  { icon: ShieldCheck, title: "Quality Support", text: "Reliable & Hassle-Free" },
];

// About page hero. Desktop: the banner fills the section and the text sits on its pale left side.
// Phones: text first, then the banner picture below it.
export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-[#e8f2fd] max-lg:flex max-lg:h-[calc(100svh-69px)] max-lg:min-h-[36rem] max-lg:flex-col max-lg:px-4 max-lg:pt-3">
      <Image
        src="/images/pages/about-banner.webp"
        alt="Split AC blowing cool air in a bright living room"
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        quality={90}
        className="hidden object-cover object-right lg:block"
      />
      {/* white wash so the text stays readable on the left */}
      <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-[62%] bg-gradient-to-r from-white via-white/85 to-transparent lg:block" />

      {/* Mumbai skyline along the bottom-left (desktop) */}
      {images.footerSkyline.src && (
        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 hidden h-28 w-[560px] opacity-60 xl:block">
          <Image src={images.footerSkyline.src} alt="" fill sizes="560px" unoptimized className="object-contain object-left-bottom" />
        </div>
      )}

      <div className="contents lg:relative lg:mx-auto lg:flex lg:max-w-[1360px] lg:min-h-[640px] lg:items-center lg:px-8 lg:pb-24 lg:pt-12 xl:min-h-[680px]">
        <div className="contents text-center lg:relative lg:z-10 lg:block lg:max-w-[640px] lg:text-left">
          <p className="anim-rise inline-flex self-center lg:self-auto items-center gap-2.5 rounded-full bg-white px-4 py-2 whitespace-nowrap text-[0.85rem] font-extrabold text-brand-950 shadow-card ring-1 ring-brand-100 sm:text-base">
            <ShieldCheck className="h-5 w-5 text-brand-600" fill="currentColor" stroke="white" aria-hidden="true" /> About Us
          </p>

          <h1 className="anim-rise [--delay:0.1s] mt-2 text-center font-heading text-[clamp(1.75rem,min(9vw,4.8svh),3rem)] font-black leading-[1.1] text-brand-950 lg:mt-5 lg:text-left lg:text-[3.1rem] xl:text-[3.5rem]">
            Your Trusted
            <br />
            AC Service Partner
            <br />
            <span className="relative inline-block text-brand-600">
              in Mumbai
              <svg viewBox="0 0 260 18" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full sm:h-4" aria-hidden="true">
                <path d="M4 14C60 5 170 2 256 8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="anim-rise [--delay:0.25s] mx-auto mt-2.5 max-w-lg text-center text-[0.95rem] leading-snug text-ink/85 sm:text-lg lg:mx-0 lg:mt-6 lg:text-left lg:leading-normal">
            A local AC service team from Bandra West, Mumbai — keeping homes, offices and shops cool with honest, on-time service.
          </p>

          <div className="anim-rise [--delay:0.4s] mt-3 flex justify-center gap-2.5 sm:gap-4 lg:mt-7 lg:justify-start">
            <a
              href={whatsappLink(messages.book)}
              target="_blank"
              rel="noopener noreferrer"
              className="shine inline-flex flex-[1.35] whitespace-nowrap sm:flex-none items-center justify-center gap-2 sm:gap-2.5 rounded-full bg-gradient-to-r from-brand-700 to-brand-500 px-3 sm:px-8 py-2.5 sm:py-3.5 text-[0.92rem] sm:text-base font-extrabold text-white shadow-[0_14px_30px_-10px_rgb(18_87_207/0.8)] transition hover:brightness-110"
            >
              <CalendarCheck className="h-5 w-5" aria-hidden="true" /> Book AC Service
            </a>
            <a
              href={telLink}
              className="inline-flex flex-1 whitespace-nowrap sm:flex-none items-center justify-center gap-2 sm:gap-2.5 rounded-full border-2 border-brand-600 bg-white px-3 sm:px-8 py-2 sm:py-3 text-[0.92rem] sm:text-base font-extrabold text-brand-950 transition hover:bg-brand-50"
            >
              <Phone className="h-5 w-5 text-brand-600" fill="currentColor" aria-hidden="true" /> Call Now
            </a>
          </div>

          <ul className="anim-rise [--delay:0.5s] relative grid auto-cols-fr grid-flow-col gap-2 py-2 max-lg:order-2 lg:mt-8 lg:flex lg:w-max lg:gap-4 lg:py-0">
            {features.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex flex-col items-center gap-1 rounded-2xl bg-white/90 px-1 py-2 text-center lg:flex-row lg:gap-3 lg:px-4 lg:py-3 lg:text-left shadow-card ring-1 ring-brand-100 backdrop-blur">
                <Icon className="h-6 w-6 shrink-0 text-brand-600 lg:h-8 lg:w-8" strokeWidth={2} aria-hidden="true" />
                <span className="leading-tight">
                  <span className="block font-heading text-[0.78rem] font-extrabold text-ink lg:text-base">{title}</span>
                  <span className="block text-[0.7rem] text-ink/75 lg:text-sm">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* phones & tablets: the banner below the text */}
      <div className="relative mt-3 min-h-[9rem] flex-1 max-lg:order-1 max-lg:-mx-4 lg:hidden">
        <Image
          src="/images/pages/about-banner.webp"
          alt=""
          fill
          sizes="100vw"
          quality={90}
          className="object-cover object-[78%_center]"
        />
      </div>
    </section>
  );
}
