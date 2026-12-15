// Home-page block: where we work, with links to the town pages and the full list.
import { MapPin, ArrowRight } from "lucide-react";
import { cities, serviceArea, counties } from "@/lib/site";

export default function ServiceAreasStrip() {
  const withPage = new Map(cities.map((c) => [c.city, c.slug]));
  return (
    <section id="service-areas" className="bg-white py-20 lg:py-28 border-t border-cream-warm">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row gap-12 lg:gap-24">
        <div className="lg:w-96 flex-shrink-0">
          <p className="text-gold-deep text-xs font-semibold tracking-[0.2em] uppercase mb-4">Where We Work</p>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal leading-tight mb-6">
            Akron, Fairlawn &amp; Summit County.
          </h2>
          <p className="text-charcoal-light text-base leading-relaxed mb-8">
            Our office is in Fairlawn. We work on homes across {counties.join(", ").replace(/, ([^,]*)$/, " and $1")} counties.
          </p>
          <a href="/service-areas" className="inline-flex items-center gap-2 text-green-dark font-semibold text-sm hover:text-green-mid">
            All service areas <ArrowRight size={15} />
          </a>
        </div>
        <ul className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-4 content-start">
          {serviceArea.map((t) => (
            <li key={t} className="flex items-center gap-2 text-charcoal-light text-[15px]">
              <MapPin size={14} className="text-green-mid flex-shrink-0" />
              {withPage.has(t) ? (
                <a href={`/service-areas/${withPage.get(t)}`} className="text-green-dark font-semibold hover:underline">{t}</a>
              ) : (
                t
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
