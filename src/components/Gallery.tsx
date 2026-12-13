import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { couple, gallery } from "../content";

export function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0 });
  const by = (dir: number) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="relative py-24 bg-gradient-to-b from-transparent via-cream to-transparent overflow-hidden">
      <div className="text-center px-6 mb-10 animate-fade-up">
        <span className="font-heading text-xs tracking-[0.4em] text-gold uppercase">Memories</span>
        <h2 className="font-display text-4xl md:text-5xl text-maroon mt-2">Their Moments</h2>
        <p className="font-serif italic text-foreground/70 mt-3">A few of their favourite memories together</p>
      </div>
      <div className="relative">
        <div
          ref={ref}
          className="flex gap-5 overflow-x-auto px-6 md:px-16 pb-6 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden cursor-grab active:cursor-grabbing"
          onPointerDown={(e) => { const el = ref.current!; drag.current = { down: true, x: e.clientX, left: el.scrollLeft }; }}
          onPointerMove={(e) => { if (!drag.current.down) return; ref.current!.scrollLeft = drag.current.left - (e.clientX - drag.current.x); }}
          onPointerUp={() => (drag.current.down = false)}
          onPointerLeave={() => (drag.current.down = false)}
        >
          {gallery.map((src, i) => (
            <figure
              key={src}
              className="snap-center shrink-0 w-[78vw] sm:w-[46vw] lg:w-[30vw] rounded-3xl overflow-hidden border border-gold/40 shadow-[0_25px_70px_-30px_rgba(139,90,30,0.55)] bg-white animate-fade-up"
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <img src={src} alt={`${couple.first} and ${couple.second} moment ${i + 1}`} draggable={false} loading="lazy" className="w-full h-[58vh] max-h-[520px] object-cover select-none" />
            </figure>
          ))}
        </div>
        <div className="flex items-center justify-center gap-4 mt-4">
          <button onClick={() => by(-1)} aria-label="Previous photos" className="w-11 h-11 rounded-full border border-gold/50 bg-white/80 text-maroon flex items-center justify-center hover:bg-white transition">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={() => by(1)} aria-label="Next photos" className="w-11 h-11 rounded-full border border-gold/50 bg-white/80 text-maroon flex items-center justify-center hover:bg-white transition">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
