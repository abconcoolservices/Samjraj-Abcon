import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import SectionTitle from "./ui/SectionTitle";
import { icons } from "./ui/Icons";
import { services } from "@/data/services";
import { site, localityGroups, phones } from "@/data/site";

const allServices = [
  ...services.map((s) => ({ href: `/services/${s.slug}`, icon: icons[s.icon], title: s.title, text: s.tagline })),
  { href: "/amc-plans", icon: CalendarDays, title: "AC AMC Plans", text: "Yearly maintenance contracts for homes, offices and shops." },
];

// About page: every service and the localities we visit, written as normal readable text (good for search)
export default function AreasServices() {
  return (
    <section className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <SectionTitle title="AC Services" highlight="Near You" subtitle="What we do and where we do it." />

      <div className="mx-auto mt-6 max-w-4xl space-y-4 text-center text-base leading-relaxed text-muted sm:text-lg">
        <p>
          {site.name} offers fast, reliable, and affordable doorstep AC repair and maintenance across Bandra West, Bandra
          East, Khar, Santacruz, and Mahim. Our expert technicians specialize in Split AC Foam Jet Service, Window AC
          repair, Cassette AC maintenance, AC gas refilling (R32, R410A, R22), water leakage fixes, PCB repair, and new AC
          installation.
        </p>
        <p>
          Whether you need home AC servicing near Pali Hill, Linking Road, Carter Road, Khar West, Santacruz West, or
          commercial office AC service in BKC and Mahim, we provide same-day service with genuine spare parts. Call{" "}
          {site.name} today for quick cooling solutions!
        </p>
      </div>

      <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <h3 className="font-heading text-2xl font-black text-ink">Our AC Services</h3>
          <ul className="mt-5 space-y-3">
            {allServices.map(({ href, icon: Icon, title, text }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex items-start gap-4 rounded-2xl bg-white p-4 shadow-card ring-1 ring-brand-100 transition hover:-translate-y-0.5 hover:ring-brand-300"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-heading text-base font-extrabold text-ink">{title}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-muted">{text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-2xl font-black text-ink">Areas We Serve</h3>
          <div className="mt-5 space-y-5">
            {localityGroups.map((group) => (
              <div key={group.name} className="rounded-3xl bg-gradient-to-br from-brand-50 to-white p-5 ring-1 ring-brand-100">
                <h4 className="flex items-center gap-2 font-heading text-lg font-extrabold text-brand-800">
                  <MapPin className="h-5 w-5" aria-hidden="true" /> AC Service in {group.name}
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.places.map((place) => (
                    <li key={place} className="rounded-full bg-white px-3 py-1.5 text-sm font-bold text-ink/85 ring-1 ring-brand-100">
                      {place}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-muted">
            Don&apos;t see your area? Call{" "}
            {phones.map(({ number, href }, i) => (
              <span key={number}>
                {i > 0 && " or "}
                <a href={href} className="font-extrabold text-brand-700 hover:underline">
                  {number}
                </a>
              </span>
            ))}{" "}
            and ask.
          </p>
        </div>
      </div>
    </section>
  );
}
