import { Phone, MapPin } from "lucide-react";
import { business, services, cities } from "@/lib/site";

const links = [
  { label: "Our Process", href: "#process" },
  { label: "Services", href: "#services" },
  { label: "Why Four Leaf", href: "#why" },
  { label: "FAQ", href: "#faq" },
  { label: "Schedule Inspection", href: "#contact" },
];

// Pages other than the home page pass home="/" so section links lead back to it.
export default function Footer({ home = "" }: { home?: string }) {
  return (
    <footer className="bg-charcoal text-white pt-16 pb-28 lg:pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:w-72">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-gold" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C9 6 4 7 4 12c0 2.2.9 4.2 2.3 5.7C7.5 19.1 9.6 20 12 20s4.5-.9 5.7-2.3C19.1 16.2 20 14.2 20 12c0-5-5-6-8-10z" opacity="0.3"/>
                  <path d="M12 2C10 5 7 6 5.5 9c1 .5 2.1.8 3.3.8C11 9.8 12.8 9 14 7.7c.3 1.5.1 3.1-.7 4.5 1.1-.2 2.2-.8 3-1.8C17.5 8.5 17 5 12 2z"/>
                </svg>
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Four Leaf Comfort Solutions</p>
                <p className="text-gold/80 text-xs">Northeast Ohio</p>
              </div>
            </div>
            <p className="text-white/65 text-sm leading-relaxed mb-6">
              Family-owned residential insulation company in Fairlawn, serving Akron
              and Summit, Medina, Portage and Stark counties.
            </p>
            <div className="flex flex-col gap-3">
              <a href="tel:3307528971" className="flex items-center gap-3 text-white/65 hover:text-white/70 transition-colors text-sm">
                <Phone size={14} className="text-gold/50" />
                (330) 752-8971
              </a>
              <a href="/service-areas" className="flex items-center gap-3 text-white/65 hover:text-white/70 transition-colors text-sm">
                <MapPin size={14} className="text-gold/50" />
                Based in Fairlawn, OH. We come to you.
              </a>
              <span className="text-white/65 text-sm pl-[26px]">Mon–Fri, 8 AM – 6 PM</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex-1 flex flex-col sm:flex-row gap-12">
            <div>
              <p className="text-white/55 text-xs font-semibold tracking-widest uppercase mb-5">
                Site
              </p>
              <ul className="flex flex-col gap-3">
                {links.map((l) => (
                  <li key={l.href}>
                    <a href={home + l.href} className="text-white/65 hover:text-white text-sm transition-colors">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-white/55 text-xs font-semibold tracking-widest uppercase mb-5">
                Services
              </p>
              <ul className="flex flex-col gap-3">
                {services.map((s) => (
                  <li key={s.slug}>
                    <a href={`/${s.slug}`} className="text-white/65 hover:text-white text-sm transition-colors">
                      {s.short}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-white/55 text-xs font-semibold tracking-widest uppercase mb-5">
                Service Areas
              </p>
              <ul className="flex flex-col gap-3">
                {cities.map((c) => (
                  <li key={c.slug}>
                    <a href={`/service-areas/${c.slug}`} className="text-white/65 hover:text-white text-sm transition-colors">
                      {c.city}, OH
                    </a>
                  </li>
                ))}
                <li>
                  <a href="/service-areas" className="text-white/65 hover:text-white text-sm transition-colors">
                    All service areas
                  </a>
                </li>
                <li>
                  <a href="/insulation-guides" className="text-white/65 hover:text-white text-sm transition-colors">
                    Homeowner guides
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-white/55 text-xs">
            © {new Date().getFullYear()} Four Leaf Comfort Solutions. All rights reserved.
          </p>
          <a href="/privacy-policy" className="text-white/65 hover:text-white text-xs transition-colors">
            Privacy Policy
          </a>
          <p className="text-white/55 text-xs">
            Family owned & operated · Northeast Ohio
          </p>
        </div>
      </div>
    </footer>
  );
}
