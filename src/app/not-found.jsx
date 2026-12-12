import Link from "next/link";
import { Home, Phone } from "lucide-react";
import { telLink } from "@/data/site";

export const metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_20%,#ffffff_0%,#eaf3ff_50%,#d6e8fd_100%)]">
      <div className="mx-auto flex min-h-[70svh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
        <p className="anim-rise text-xs font-bold uppercase tracking-[0.3em] text-brand-700">Error 404</p>
        <p className="anim-rise [--delay:0.1s] mt-3 font-heading text-[7rem] font-black leading-none text-brand-800 sm:text-[10rem]">
          4<span className="text-brand-500">0</span>4
        </p>
        <h1 className="anim-rise [--delay:0.2s] mt-4 font-heading text-3xl font-extrabold text-ink sm:text-4xl">
          This page is <span className="text-brand-600">out of service</span>
        </h1>
        <p className="anim-rise [--delay:0.3s] mt-3 max-w-md text-muted">The link may be broken or the page has moved. Our ACs work better than this link!</p>
        <div className="anim-rise [--delay:0.4s] mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="shine inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-800 to-brand-600 px-7 py-3 text-sm font-extrabold text-white shadow-soft">
            <Home className="h-4 w-4" aria-hidden="true" /> Back to Home
          </Link>
          <Link href="/services" className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-brand-700 bg-white px-7 py-[10px] text-sm font-extrabold text-brand-800">
            Our Services
          </Link>
          <a href={telLink} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-extrabold text-brand-800 shadow-card ring-1 ring-brand-100">
            <Phone className="h-4 w-4" fill="currentColor" aria-hidden="true" /> Call Us
          </a>
        </div>
      </div>
    </section>
  );
}
