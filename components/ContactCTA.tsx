"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Phone, Mail, MapPin, ArrowRight, CheckCircle, ShieldCheck } from "lucide-react";
import { attributionFields, newEventId, pushEvent } from "@/lib/tracking";
import { business, services } from "@/lib/site";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xzdlqzdq";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactCTA({
  location = "contact_section",
  defaultService = "",
}: {
  location?: string;
  defaultService?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [status, setStatus] = useState<Status>("idle");
  const inFlight = useRef(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", town: "", service: defaultService, message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    setStatus("submitting");
    const eventId = newEventId();

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          town: form.town,
          service: form.service,
          page: typeof window !== "undefined" ? window.location.pathname : "",
          message: form.message,
          ...attributionFields(),
          event_id: eventId,
        }),
      });

      const data = await res.json().catch(() => null);

      if (res.ok) {
        setStatus("success");
        // Counts as a lead only when Formspree confirms it accepted the submission.
        if (data?.ok === true) {
          pushEvent("quote_form_success", {
            event_id: eventId,
            form_id: "quote_form",
            form_location: location,
            service_needed: form.service || "not_given",
          });
        }
      } else {
        console.error("[Formspree] Submission rejected:", data);
        pushEvent("quote_form_error", { event_id: eventId, error_type: String(res.status) });
        setStatus("error");
      }
    } catch (err) {
      console.error("[Formspree] Network error:", err);
      pushEvent("quote_form_error", { event_id: eventId, error_type: "network" });
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  };

  return (
    <section id="contact" className="bg-green-dark py-24 lg:py-36 relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gold/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Left: copy */}
          <div className="lg:w-[480px] flex-shrink-0">
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
              className="text-gold-pale text-xs font-semibold tracking-[0.2em] uppercase mb-4"
            >
              Get Started
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl md:text-5xl text-white leading-tight mb-6"
            >
              Get Your Home Checked
              Before Another Season of
              <span className="text-gold"> Uneven Temperatures.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/45 text-base leading-relaxed mb-12"
            >
              We'll come out, take a full look at your attic and any problem walls,
              and give you a written scope and quote. No obligation.
            </motion.p>

            {/* Contact details */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-col gap-5"
            >
              {[
                { icon: Phone, label: "(330) 752-8971", href: "tel:3307528971" },
                { icon: MapPin, label: "We come to you: Akron, Fairlawn & Summit County", href: "/service-areas" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-center gap-4 text-white/40 hover:text-white/70 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                    <Icon size={15} className="text-gold/60 group-hover:text-gold transition-colors" />
                  </div>
                  <span className="text-sm">{label}</span>
                </a>
              ))}
            </motion.div>

            {/* Trust badge: general liability certificate on file (policy 8/20/2026 to 8/20/2027) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap gap-3 mt-8"
            >
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3.5 py-2">
                <ShieldCheck size={13} className="text-gold/70" />
                <span className="text-white/50 text-xs font-medium tracking-wide">Insured</span>
              </div>
            </motion.div>
          </div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1"
          >
            {status === "success" ? (
              <div className="bg-green-mid/40 border border-white/10 rounded-2xl p-10 flex flex-col items-center justify-center text-center min-h-[400px]">
                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mb-5">
                  <CheckCircle size={28} className="text-gold" />
                </div>
                <h3 className="text-white font-serif text-2xl mb-3">We'll be in touch.</h3>
                <p className="text-white/40 text-sm leading-relaxed max-w-xs">
                  Thanks for reaching out. We'll call or email you to set up a
                  time for your free inspection.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 lg:p-10 flex flex-col gap-5"
              >
                {status === "error" && (
                  <div className="bg-red-500/10 border border-red-400/20 rounded-xl px-4 py-3.5 text-red-300 text-sm">
                    Something went wrong. Please try again or call us at{" "}
                    <a href="tel:3307528971" className="underline underline-offset-2">
                      (330) 752-8971
                    </a>
                    .
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="cf-name" className="text-white/70 text-xs font-medium tracking-wide uppercase">
                      Name
                    </label>
                    <input
                      id="cf-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/40 text-sm focus:outline-none focus:border-gold/40 transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="cf-phone" className="text-white/70 text-xs font-medium tracking-wide uppercase">
                      Phone
                    </label>
                    <input
                      id="cf-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="Best number to reach you"
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/40 text-sm focus:outline-none focus:border-gold/40 transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="cf-email" className="text-white/70 text-xs font-medium tracking-wide uppercase">
                    Email
                  </label>
                  <input
                      id="cf-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Optional — for your written quote"
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/40 text-sm focus:outline-none focus:border-gold/40 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="cf-town" className="text-white/70 text-xs font-medium tracking-wide uppercase">
                      Town
                    </label>
                    <input
                      id="cf-town"
                      type="text"
                      autoComplete="address-level2"
                      value={form.town}
                      onChange={(e) => setForm({ ...form, town: e.target.value })}
                      placeholder="e.g. Akron, Fairlawn, Stow"
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/40 text-sm focus:outline-none focus:border-gold/40 transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="cf-service" className="text-white/70 text-xs font-medium tracking-wide uppercase">
                      What do you need?
                    </label>
                    <select
                      id="cf-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="bg-green-dark border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-gold/40 transition-colors"
                    >
                      <option value="">Not sure yet</option>
                      {services.map((s) => (
                        <option key={s.slug} value={s.short}>
                          {s.short}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="cf-message" className="text-white/70 text-xs font-medium tracking-wide uppercase">
                    Tell Us About Your Home
                  </label>
                  <textarea
                      id="cf-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Which rooms bother you most? Hot upstairs? Cold bedroom? Drafts? Anything helps."
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/40 text-sm focus:outline-none focus:border-gold/40 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="mt-2 w-full flex items-center justify-center gap-2.5 bg-gold hover:bg-gold-light disabled:opacity-60 disabled:cursor-not-allowed text-green-dark font-semibold text-base px-7 py-4 rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-gold/20"
                >
                  {status === "submitting" ? "Sending…" : "Schedule Free Inspection"}
                  {status !== "submitting" && <ArrowRight size={16} />}
                </button>

                <p className="text-white/20 text-xs text-center">
                  No spam. No sales calls. Just a confirmation and a time that works.
                </p>
                <p className="text-white/40 text-xs text-center">
                  By submitting this form you agree that Four Leaf Comfort Solutions may contact you
                  about your request. See our{" "}
                  <a href="/privacy-policy" className="underline underline-offset-2 hover:text-white">
                    Privacy Policy
                  </a>
                  .
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
