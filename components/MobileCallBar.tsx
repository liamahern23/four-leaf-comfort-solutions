// Always-visible call and inspection buttons on phones (hidden from the lg breakpoint up).
import { Phone, ClipboardCheck } from "lucide-react";

export default function MobileCallBar() {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-green-dark/95 backdrop-blur border-t border-white/10 px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] flex gap-2.5">
      <a
        href="tel:3307528971"
        data-loc="sticky_mobile_bar"
        className="flex-1 flex items-center justify-center gap-2 bg-gold text-green-dark font-semibold text-[15px] py-3 rounded-full"
      >
        <Phone size={17} /> Call (330) 752-8971
      </a>
      <a
        href="#contact"
        className="flex-1 flex items-center justify-center gap-2 border border-white/25 text-white font-medium text-[15px] py-3 rounded-full"
      >
        <ClipboardCheck size={17} /> Free inspection
      </a>
    </div>
  );
}
