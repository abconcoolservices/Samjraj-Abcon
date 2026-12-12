import { Award, CalendarDays, CircleHelp, CreditCard, Layers, MessageCircleQuestion, Phone, ShieldCheck, Tag, Zap } from "lucide-react";
import InnerHero from "@/components/InnerHero";
import BookCta from "@/components/BookCta";
import { FaqList } from "@/components/Faqs";
import FaqLangToggle from "@/components/ui/FaqLangToggle";
import { icons, WhatsAppIcon } from "@/components/ui/Icons";
import { faqs, moreFaqs } from "@/data/content";
import { services } from "@/data/services";
import { telLink, whatsappLink, messages } from "@/data/site";

export const metadata = {
  title: "AC Service FAQs",
  description: "Answers about AC service, gas filling, repair, installation, AMC plans, booking and pricing in Bandra West, Mumbai.",
  alternates: { canonical: "/faqs" },
};

const trust = [
  { icon: Zap, lines: ["Quick", "Response"] },
  { icon: ShieldCheck, lines: ["Verified", "Technicians"] },
  { icon: Tag, lines: ["Transparent", "Pricing"] },
  { icon: Award, lines: ["Reliable", "Service"] },
];

// General + booking/pricing + one group per service
const groups = [
  { title: "General", kind: "General", icon: CircleHelp, items: faqs },
  { title: "Booking & Visit", kind: "Booking", icon: CalendarDays, items: moreFaqs["Booking & Visit"] },
  { title: "Pricing & Payment", kind: "Pricing", icon: CreditCard, items: moreFaqs["Pricing & Payment"] },
  ...services.map((s) => ({ title: s.title, kind: "Service", icon: icons[s.icon], items: s.faqs })),
];
const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// FAQPage structured data so search engines can show the answers
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: groups.flatMap((g) =>
    g.items.map(({ qEn, aEn }) => ({ "@type": "Question", name: qEn, acceptedAnswer: { "@type": "Answer", text: aEn } })),
  ),
};

export default function FaqsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <InnerHero
        crumb="FAQs"
        badgeIcon={CircleHelp}
        badge="Help Centre"
        title="Frequently Asked"
        highlight="Questions"
        text="Everything you want to know about our AC services, booking, pricing and AMC plans."
        image="/images/pages/faq-ac-tools-v2.webp"
        alt="Opened split AC with a multimeter and a Samraj AC Service tool bag"
        trust={trust}
      />

      <section className="mx-auto grid max-w-[1360px] grid-cols-[minmax(0,1fr)] gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-10 lg:px-8">
        {/* topic list (sticky on desktop, scrolling chips on phones) */}
        <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden lg:rounded-2xl lg:bg-white lg:shadow-[0_18px_40px_-20px_rgb(10_42_107/0.35)] lg:ring-1 lg:ring-brand-100">
            <div className="hidden items-center gap-3 bg-gradient-to-r from-brand-700 to-brand-500 px-5 py-4 text-white lg:flex">
              <Layers className="h-6 w-6" aria-hidden="true" />
              <p className="font-heading text-lg font-extrabold">FAQ Topics</p>
            </div>
            <ul className="flex gap-2 overflow-x-auto pb-2 lg:block lg:overflow-visible lg:p-2 lg:pb-2">
              {groups.map((g, i) => {
                const Icon = g.icon;
                return (
                  <li key={g.title} className="shrink-0 lg:border-b lg:border-brand-100 lg:last:border-b-0">
                    <a
                      href={`#${slugify(g.title)}`}
                      className="flex items-center gap-2.5 whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-bold text-ink shadow-card ring-1 ring-brand-100 transition hover:bg-brand-50 hover:text-brand-700 lg:rounded-xl lg:bg-transparent lg:px-3 lg:py-3 lg:shadow-none lg:ring-0"
                    >
                      <Icon className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                      <span className="flex-1">{g.title}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-6 hidden rounded-2xl bg-gradient-to-br from-brand-800 to-brand-600 p-5 text-white shadow-soft lg:block">
            <MessageCircleQuestion className="h-8 w-8" aria-hidden="true" />
            <p className="mt-3 font-heading text-lg font-extrabold">Still have a question?</p>
            <p className="mt-1 text-sm text-brand-100">We reply quickly on WhatsApp.</p>
            <a
              href={whatsappLink(messages.book)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-extrabold text-brand-800"
            >
              <WhatsAppIcon className="h-5 w-5" /> Ask Us
            </a>
          </div>
        </aside>

        <div className="min-w-0 space-y-12">
          <FaqLangToggle className="-mb-6" />
          {groups.map((g, gi) => (
            <div key={g.title} id={slugify(g.title)} className="scroll-mt-28">
              <div className="flex items-stretch gap-3">
                <span aria-hidden="true" className="w-1.5 rounded-full bg-gradient-to-b from-brand-500 to-brand-800" />
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-600">{g.kind}</p>
                  <h2 className="font-heading text-2xl font-black text-ink sm:text-[1.7rem]">
                    {g.kind === "Service" ? g.title : g.title === "General" ? "General Questions" : g.title}
                  </h2>
                </div>
              </div>
              <div className="mt-5">
                <FaqList items={g.items} name={`faq-${slugify(g.title)}`} firstOpen={gi === 0} />
              </div>
            </div>
          ))}

          <div className="flex flex-col items-center gap-4 rounded-2xl bg-brand-50 p-6 text-center ring-1 ring-brand-100 sm:flex-row sm:text-left lg:hidden">
            <p className="flex-1 font-heading text-lg font-extrabold text-ink">Still have a question?</p>
            <a href={telLink} className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-extrabold text-white">
              <Phone className="h-4 w-4" fill="currentColor" aria-hidden="true" /> Call Us
            </a>
          </div>
        </div>
      </section>

      <BookCta />
    </>
  );
}
