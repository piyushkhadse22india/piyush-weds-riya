import { useEffect, useRef } from "react";
import { functions, functionsSubtitle } from "../content";

function FunctionVideo({ src, title, first }: { src: string; title: string; first: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      (entries) => { for (const e of entries) e.isIntersecting ? v.play().catch(() => {}) : v.pause(); },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  const mask = first
    ? "linear-gradient(to bottom, black 0%, black 88%, transparent 100%)"
    : "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)";
  return (
    <div className={first ? "relative" : "relative -mt-[9vw]"} style={{ maskImage: mask, WebkitMaskImage: mask }}>
      <video ref={ref} src={src} aria-label={title} muted playsInline preload="auto" className="block w-full h-auto align-bottom" />
    </div>
  );
}

export function Functions() {
  return (
    <section className="relative bg-cream">
      <div className="text-center py-20 px-6 animate-fade-up bg-gradient-to-b from-background to-cream">
        <span className="font-heading text-xs tracking-[0.4em] text-gold uppercase">Celebrations</span>
        <h2 className="font-display text-4xl md:text-5xl text-maroon mt-2">Wedding Functions</h2>
        <p className="font-serif italic text-foreground/70 mt-3">{functionsSubtitle}</p>
      </div>
      <div className="relative flex flex-col bg-cream">
        {functions.map((f, i) => <FunctionVideo key={f.name} src={f.video} title={f.name} first={i === 0} />)}
      </div>
      <div className="h-24 -mt-[6vw] bg-gradient-to-b from-cream to-background" />
    </section>
  );
}
