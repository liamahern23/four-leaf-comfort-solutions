"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { homeFaqs, type QA } from "@/lib/site";
import { Plus, Minus } from "lucide-react";

type Item = QA;

function FAQItem({ item, index, inView }: { item: Item; index: number; inView: boolean }) {
  const [open, setOpen] = useState(false);
  const id = index;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.05 + index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="border-b border-charcoal/10 last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={`faq-a-${id}`}
        className="w-full flex items-start justify-between gap-6 py-7 text-left group"
      >
        <span className="font-medium text-charcoal text-[16px] leading-snug group-hover:text-green-dark transition-colors">
          {item.q}
        </span>
        <span className="flex-shrink-0 w-8 h-8 rounded-full border border-charcoal/15 flex items-center justify-center mt-0.5 group-hover:border-green/30 group-hover:bg-green/5 transition-all">
          {open ? (
            <Minus size={14} className="text-green-dark" />
          ) : (
            <Plus size={14} className="text-charcoal/50" />
          )}
        </span>
      </button>

      {/* The answer is always in the HTML (search engines and screen readers see it); only its height animates. */}
      <div
        id={`faq-a-${id}`}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-charcoal-light text-[15px] leading-relaxed pb-7 max-w-2xl">{item.a}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function FAQ({
  items = homeFaqs,
  title = "Common questions.",
  id = "faq",
}: {
  items?: Item[];
  title?: string;
  id?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id={id} className="bg-cream py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24" ref={ref}>
          {/* Left */}
          <div className="lg:w-72 flex-shrink-0">
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
              className="text-gold-deep text-xs font-semibold tracking-[0.2em] uppercase mb-4"
            >
              Questions
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl md:text-5xl text-charcoal leading-tight mb-6"
            >
              {title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-charcoal-light text-base leading-relaxed mb-8"
            >
              Still not sure? Give us a call or send a message. We're happy to
              talk through your situation before you schedule anything.
            </motion.p>
            <motion.a
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              href="tel:3307528971"
              className="inline-flex items-center text-green-dark font-semibold text-sm hover:text-green-mid transition-colors"
            >
              (330) 752-8971 →
            </motion.a>
          </div>

          {/* Right: FAQ list */}
          <div className="flex-1">
            {items.map((item, i) => (
              <FAQItem key={item.q} item={item} index={i} inView={inView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
