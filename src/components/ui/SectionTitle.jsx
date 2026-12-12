// Blue heading with a line on each side, as in the design
export default function SectionTitle({ eyebrow, title, highlight, subtitle, lines = true, className = "" }) {
  return (
    <div data-reveal="up" className={`text-center ${className}`}>
      {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink/80 sm:text-sm">{eyebrow}</p>}
      <div className="flex items-center justify-center gap-4 sm:gap-6">
        {lines && <span aria-hidden="true" className="h-0.5 w-10 rounded-full bg-brand-700 sm:w-20" />}
        <h2 className="font-heading text-[1.75rem] font-extrabold leading-tight text-brand-800 sm:text-4xl">
          {title} {highlight && <span className="text-brand-600">{highlight}</span>}
        </h2>
        {lines && <span aria-hidden="true" className="h-0.5 w-10 rounded-full bg-brand-700 sm:w-20" />}
      </div>
      {subtitle && <p className="mt-2 text-sm text-muted sm:text-base">{subtitle}</p>}
    </div>
  );
}
