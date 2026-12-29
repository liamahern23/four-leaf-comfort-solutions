// Homeowner guide cards, used on the guides index and linked from service, city and home pages.
import { ArrowRight } from "lucide-react";
import { articles, guidePath, GUIDES, type Article } from "@/lib/articles";

export function GuideCards({
  items = articles, title = "Homeowner guides", intro, exclude, bg = "bg-white",
}: { items?: Article[]; title?: string; intro?: string; exclude?: string; bg?: string }) {
  const list = items.filter((a) => a.slug !== exclude);
  if (!list.length) return null;
  return (
    <section className={`${bg} py-16 lg:py-20`} aria-labelledby="guides-heading">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <p className="text-gold-deep text-xs font-semibold tracking-[0.2em] uppercase mb-4">Learn before you call</p>
        <h2 id="guides-heading" className="font-serif text-3xl md:text-4xl text-charcoal leading-tight mb-4">{title}</h2>
        {intro && <p className="text-charcoal-light text-[17px] leading-relaxed max-w-3xl mb-8">{intro}</p>}
        <div className={`grid grid-cols-1 sm:grid-cols-2 ${list.length > 2 ? "lg:grid-cols-4" : ""} gap-4 ${intro ? "" : "mt-6"}`}>
          {list.map((a) => (
            <a key={a.slug} href={guidePath(a.slug)} className="group flex flex-col bg-cream rounded-2xl p-6 border border-cream-warm hover:border-green/25 transition-colors">
              <p className="text-charcoal font-semibold leading-snug mb-2 group-hover:text-green-dark">{a.h1}</p>
              <p className="text-charcoal-light text-sm leading-relaxed mb-4 flex-1">{a.card}</p>
              <span className="inline-flex items-center gap-1.5 text-green-dark text-sm font-medium">
                Read the guide <ArrowRight size={14} />
              </span>
            </a>
          ))}
        </div>
        <a href={GUIDES} className="inline-flex items-center gap-1.5 text-green-dark text-sm font-medium mt-6 underline underline-offset-2 decoration-green/30">
          All insulation guides <ArrowRight size={14} />
        </a>
      </div>
    </section>
  );
}
