// Building blocks shared by the service and service-area pages. Server components, same brand system as the home page.
import Image from "next/image";
import type { ReactNode } from "react";
import { Phone, ChevronRight, ArrowRight, CheckCircle2 } from "lucide-react";
import type { Img, Section } from "@/lib/site";
import { services, cities } from "@/lib/site";

// Copy in content/site.json may carry in-text links as [label](/path). Only site-relative paths are linked.
const LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
export function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of Array.from(text.matchAll(LINK))) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    out.push(
      <a key={i} href={m[2]} className="text-green-dark font-medium underline underline-offset-2 decoration-green/30 hover:decoration-green-dark">
        {m[1]}
      </a>
    );
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** Plain text with link markup removed (for schema and previews). */
export const plain = (t: string) => t.replace(LINK, "$1");

export function Crumbs({ items }: { items: { name: string; path?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-white/80 text-xs">
        {items.map((it, i) => (
          <li key={it.name} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight size={12} className="text-white/30" />}
            {it.path ? (
              <a href={it.path} className="hover:text-white transition-colors">{it.name}</a>
            ) : (
              <span aria-current="page" className="text-white/80">{it.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SubHero({
  eyebrow, h1, lede, crumbs,
}: { eyebrow: string; h1: string; lede: string; crumbs: { name: string; path?: string }[] }) {
  return (
    <section className="relative bg-green overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-white/8 blur-[140px] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-16 lg:pt-40 lg:pb-24">
        <Crumbs items={crumbs} />
        <p className="text-gold-pale text-xs font-semibold tracking-[0.2em] uppercase mb-5">{eyebrow}</p>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] tracking-tight max-w-4xl mb-6">
          {h1}
        </h1>
        <p className="text-white/80 text-lg md:text-xl leading-relaxed max-w-3xl mb-10">{lede}</p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#contact"
            className="inline-flex items-center justify-center bg-gold hover:bg-gold-light text-green-dark font-semibold text-base px-8 py-4 rounded-full transition-colors"
          >
            Schedule Free Inspection
          </a>
          <a
            href="tel:3307528971"
            data-loc="subpage_hero"
            className="inline-flex items-center justify-center gap-2 border border-white/25 text-white/85 hover:text-white hover:border-white/50 font-medium text-base px-8 py-4 rounded-full transition-colors"
          >
            <Phone size={16} /> (330) 752-8971
          </a>
        </div>
      </div>
    </section>
  );
}

export function Figure({ img, priority = false }: { img: Img; priority?: boolean }) {
  const portrait = img.h > img.w;
  return (
    <figure className={portrait ? "max-w-sm" : ""}>
      <Image
        src={img.src}
        alt={img.alt}
        width={img.w}
        height={img.h}
        priority={priority}
        sizes={portrait ? "(min-width: 1024px) 384px, 100vw" : "(min-width: 1024px) 760px, 100vw"}
        className="w-full h-auto rounded-2xl border border-cream-warm"
      />
      <figcaption className="text-charcoal-light/80 text-xs leading-relaxed mt-3">{img.caption}</figcaption>
    </figure>
  );
}

export function Sections({ sections }: { sections: Section[] }) {
  return (
    <div className="flex flex-col gap-12">
      {sections.map((s) => (
        <section key={s.h}>
          <h2 className="font-serif text-3xl md:text-[34px] text-charcoal leading-tight mb-5">{s.h}</h2>
          {s.list && (
            <ul className="flex flex-col gap-3 max-w-3xl">
              {s.list.map((t) => (
                <li key={t} className="flex gap-3 text-charcoal-light text-[16px] leading-relaxed">
                  <CheckCircle2 size={18} className="text-green-mid flex-shrink-0 mt-1" />
                  <span><Rich text={t} /></span>
                </li>
              ))}
            </ul>
          )}
          {s.p?.map((t) => (
            <p key={t.slice(0, 40)} className="text-charcoal-light text-[17px] leading-relaxed mb-4 max-w-3xl"><Rich text={t} /></p>
          ))}
          {s.sub?.map((x) => (
            <div key={x.h} className="mt-7">
              <h3 className="text-charcoal font-semibold text-xl mb-3">{x.h}</h3>
              {x.p.map((t) => (
                <p key={t.slice(0, 40)} className="text-charcoal-light text-[17px] leading-relaxed mb-4 max-w-3xl"><Rich text={t} /></p>
              ))}
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}

export function Sidebar({ current }: { current?: string }) {
  return (
    <aside className="flex flex-col gap-6 lg:sticky lg:top-28">
      <div className="bg-green-dark rounded-2xl p-7 text-white">
        <p className="font-serif text-2xl leading-snug mb-3">Free inspection, written quote.</p>
        <p className="text-white/80 text-sm leading-relaxed mb-6">
          We measure, check what you have now and put the scope and price in writing. No obligation.
        </p>
        <a href="tel:3307528971" data-loc="sidebar" className="flex items-center justify-center gap-2 bg-gold text-green-dark font-semibold py-3.5 rounded-full mb-3">
          <Phone size={16} /> (330) 752-8971
        </a>
        <a href="#contact" className="flex items-center justify-center gap-2 border border-white/25 text-white/85 font-medium py-3.5 rounded-full">
          Request online <ArrowRight size={15} />
        </a>
        <p className="text-white/75 text-xs text-center mt-4">Mon–Fri, 8 AM – 6 PM · Insured · Family-owned</p>
      </div>
      <div className="bg-white rounded-2xl p-7 border border-cream-warm">
        <p className="text-gold-deep text-xs font-semibold tracking-[0.2em] uppercase mb-4">Services</p>
        <ul className="flex flex-col gap-2.5">
          {services.map((s) => (
            <li key={s.slug}>
              <a
                href={`/${s.slug}`}
                aria-current={current === s.slug ? "page" : undefined}
                className={`text-sm transition-colors ${current === s.slug ? "text-green-dark font-semibold" : "text-charcoal-light hover:text-green-dark"}`}
              >
                {s.short}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-gold-deep text-xs font-semibold tracking-[0.2em] uppercase mt-7 mb-4">Service areas</p>
        <ul className="flex flex-col gap-2.5">
          {cities.map((c) => (
            <li key={c.slug}>
              <a href={`/service-areas/${c.slug}`} className="text-charcoal-light hover:text-green-dark text-sm transition-colors">
                {c.city}, OH
              </a>
            </li>
          ))}
          <li>
            <a href="/service-areas" className="text-charcoal-light hover:text-green-dark text-sm transition-colors">All areas we serve</a>
          </li>
        </ul>
        <p className="text-gold-deep text-xs font-semibold tracking-[0.2em] uppercase mt-7 mb-4">Homeowner guides</p>
        <a href="/insulation-guides" className="text-charcoal-light hover:text-green-dark text-sm transition-colors">Ice dams, drafts, cold rooms and more</a>
      </div>
    </aside>
  );
}

export function RelatedServices({ slugs }: { slugs: string[] }) {
  const list = slugs.map((s) => services.find((x) => x.slug === s)!).filter(Boolean);
  return (
    <section className="bg-white py-16 lg:py-20 border-t border-cream-warm">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="font-serif text-3xl text-charcoal mb-8">Related services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {list.map((s) => (
            <a key={s.slug} href={`/${s.slug}`} className="group bg-cream rounded-2xl p-7 border border-cream-warm hover:border-green/25 transition-colors">
              <p className="text-charcoal font-semibold text-lg mb-2 group-hover:text-green-dark">{s.short}</p>
              <p className="text-charcoal-light text-sm leading-relaxed mb-4">{s.gbp.split(". ")[0]}.</p>
              <span className="inline-flex items-center gap-1.5 text-green-dark text-sm font-semibold">
                Learn more <ArrowRight size={14} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
