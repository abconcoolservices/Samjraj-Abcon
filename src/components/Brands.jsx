import Image from "next/image";
import SectionTitle from "./ui/SectionTitle";
import BrandSwiper from "./ui/BrandSwiper";

// Logo files live in /public/images/brands. `h` = logo height inside the tile (wide logos get less).
const brands = [
  { name: "Voltas", file: "voltas", h: "h-8 sm:h-9" },
  { name: "LG", file: "lg", h: "h-11 sm:h-12" },
  { name: "Samsung", file: "samsung", h: "h-9 sm:h-10" },
  { name: "Daikin", file: "daikin", h: "h-7 sm:h-8" },
  { name: "Hitachi", file: "hitachi", h: "h-6 sm:h-7" },
  { name: "Carrier", file: "carrier", h: "h-11 sm:h-12" },
  { name: "Blue Star", file: "bluestar", h: "h-7 sm:h-8" },
];

export default function Brands() {
  return (
    <section className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SectionTitle
        eyebrow="We service all major brands"
        title="All AC"
        highlight="Brands Covered"
        subtitle="Split and Window AC – Service, Repair & Installation"
      />

      {/* phones & tablets: endless swipeable strip */}
      <div className="-mx-4 mt-7 sm:-mx-6 lg:hidden">
        <BrandSwiper brands={brands} />
      </div>

      {/* desktop: all brands in one grid */}
      <div className="relative mt-10 hidden overflow-hidden rounded-[28px] lg:block bg-gradient-to-br from-brand-50 via-white to-brand-100/70 p-4 ring-1 ring-brand-100 sm:p-6">
        <span aria-hidden="true" className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-brand-200/50 blur-3xl" />
        <span aria-hidden="true" className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-sky-200/50 blur-3xl" />

        <ul className="relative grid grid-cols-2 gap-3 min-[480px]:grid-cols-4 sm:gap-4 lg:grid-cols-4 xl:grid-cols-8">
          {brands.map(({ name, file, h }, i) => (
            <li
              key={name}
              data-reveal="pop"
              data-delay={i * 70}
              className="group flex h-20 items-center justify-center rounded-2xl bg-white px-4 shadow-[0_10px_24px_-16px_rgb(10_42_107/0.45)] ring-1 ring-brand-100 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_32px_-16px_rgb(10_42_107/0.55)] hover:ring-brand-300 sm:h-24"
            >
              <span className={`relative block w-full transition duration-300 group-hover:scale-105 ${h}`}>
                <Image src={`/images/brands/${file}.webp`} alt={`${name} AC`} fill sizes="180px" className="object-contain" />
              </span>
            </li>
          ))}
          <li data-reveal="pop" data-delay="490" className="flex h-20 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 px-3 text-center shadow-[0_14px_28px_-14px_rgb(13_71_176/0.8)] sm:h-24">
            <span className="font-heading text-sm font-extrabold leading-tight text-white sm:text-base">
              &amp; All
              <br />
              Major Brands
            </span>
          </li>
        </ul>
      </div>

      <p className="mx-auto mt-5 text-center text-xs text-muted/80">
        Brand names and logos belong to their respective owners. We are an independent AC service provider.
      </p>
    </section>
  );
}
