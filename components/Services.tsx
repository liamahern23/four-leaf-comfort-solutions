"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Attic Insulation",
    href: "/attic-insulation",
    subtitle: "Blown-In",
    body: "We blow in fiberglass or cellulose insulation, sized from the product's coverage chart for the R-value on your quote. DOE recommends R-49 to R-60 for attics in our climate zone.",
    detail: "Free inspection & written quote",
    accent: true,
  },
  {
    number: "02",
    title: "Blown-In Insulation",
    href: "/blown-in-insulation",
    subtitle: "Fiberglass or Cellulose",
    body: "Loose-fill insulation blown into attic floors, and into existing exterior walls through small drilled holes. The product and R-value are named on your written quote.",
    detail: "Attics & existing walls",
    accent: false,
  },
  {
    number: "03",
    title: "Wall Insulation",
    href: "/wall-insulation",
    subtitle: "Existing Walls",
    body: "We drill small holes into each stud bay, blow in insulation and patch the holes, without removing the walls. For older homes with hollow or partly filled exterior walls.",
    detail: "No wall removal",
    accent: false,
  },
  {
    number: "04",
    title: "Air Sealing",
    href: "/air-sealing",
    subtitle: "Top Plates & Penetrations",
    body: "We seal around electrical boxes, plumbing penetrations, top plates, dropped ceilings and other attic bypasses. When it's on your quote, it's done before insulation goes in.",
    detail: "Quoted from what we find",
    accent: false,
  },
  {
    number: "05",
    title: "Baffles & Ventilation",
    href: "/attic-baffles-ventilation",
    subtitle: "At the Eaves",
    body: "Baffles hold blown insulation back from the soffit vents so outside air can enter the attic at the eaves. We check the eaves on every inspection and quote baffles where they're needed.",
    detail: "Installed where needed",
    accent: false,
  },
  {
    number: "06",
    title: "Insulation Removal",
    href: "/insulation-removal",
    subtitle: "Old, Damaged, or Contaminated",
    body: "Old insulation with rodent damage, moisture staining or heavy compaction sometimes needs to come out before new material goes in. We vacuum it out, bag it and haul it away.",
    detail: "Removal & haul-away",
    accent: false,
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="bg-cream py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 lg:mb-20" ref={ref}>
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
              className="text-gold-deep text-xs font-semibold tracking-[0.2em] uppercase mb-4"
            >
              What We Do
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl md:text-5xl text-charcoal leading-tight"
            >
              Residential insulation,
              {" "}<br />
              done properly.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-charcoal-light max-w-sm text-base leading-relaxed"
          >
            We don't do commercial, new construction, or a dozen other things.
            We do residential insulation — and we do it well.
          </motion.p>
        </div>

        {/* Services list */}
        <div className="flex flex-col gap-4">
          {services.map((s, i) => (
            <motion.a
              href={s.href}
              key={s.number}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.1 + i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group rounded-2xl p-7 lg:p-9 border transition-all duration-300 cursor-pointer block ${
                s.accent
                  ? "bg-white border-green/30 shadow-md shadow-green/8"
                  : "bg-white border-cream-warm hover:border-green/20 hover:shadow-lg hover:shadow-green/5"
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12">
                {/* Number */}
                <span
                  className={`text-4xl font-serif font-medium flex-shrink-0 ${
                    s.accent ? "text-green/20" : "text-charcoal/10"
                  }`}
                >
                  {s.number}
                </span>

                {/* Title block */}
                <div className="lg:w-64 flex-shrink-0">
                  <h3
                    className={`font-semibold text-xl mb-1 ${
                      s.accent ? "text-green-dark" : "text-charcoal"
                    }`}
                  >
                    {s.title}
                  </h3>
                  <p
                    className={`text-xs font-medium tracking-widest uppercase ${
                      s.accent ? "text-green-muted" : "text-green-muted"
                    }`}
                  >
                    {s.subtitle}
                  </p>
                </div>

                {/* Body */}
                <p
                  className={`flex-1 text-sm leading-relaxed ${
                    s.accent ? "text-charcoal-light" : "text-charcoal-light"
                  }`}
                >
                  {s.body}
                </p>

                {/* Detail tag */}
                <div className="flex-shrink-0 flex items-center gap-2">
                  <span
                    className={`text-xs px-3 py-1.5 rounded-full border ${
                      s.accent
                        ? "border-green/20 text-green-mid"
                        : "border-green/15 text-green-mid"
                    }`}
                  >
                    {s.detail}
                  </span>
                  <ArrowRight
                    size={16}
                    className={`opacity-60 group-hover:opacity-100 transition-opacity ${
                      s.accent ? "text-gold" : "text-green-dark"
                    }`}
                  />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
