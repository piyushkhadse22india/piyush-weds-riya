import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { dates, media } from "../content";

function remaining(target: Date) {
  const t = Math.max(0, target.getTime() - Date.now());
  return {
    d: Math.floor(t / 864e5),
    h: Math.floor((t / 36e5) % 24),
    m: Math.floor((t / 6e4) % 60),
    s: Math.floor((t / 1e3) % 60),
  };
}

function Countdown({ target }: { target: Date }) {
  const [t, setT] = useState(() => remaining(target));
  useEffect(() => {
    const id = setInterval(() => setT(remaining(target)), 1000);
    return () => clearInterval(id);
  }, [target]);
  const cells: [string, number][] = [["Days", t.d], ["Hours", t.h], ["Minutes", t.m], ["Seconds", t.s]];
  return (
    <div className="grid grid-cols-4 gap-3 md:gap-5 max-w-2xl mx-auto">
      {cells.map(([label, v]) => (
        <div key={label} className="rounded-xl border border-gold/40 bg-white/10 backdrop-blur-md px-2 py-4 md:py-6 text-center shadow-lg">
          <div className="font-display text-3xl md:text-5xl text-shimmer-gold tabular-nums">{String(v).padStart(2, "0")}</div>
          <div className="mt-1 text-[10px] md:text-xs tracking-[0.3em] uppercase text-white/80">{label}</div>
        </div>
      ))}
    </div>
  );
}

export function SaveTheDate() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const drawing = useRef(false);
  const target = dates.countdownTarget ? new Date(dates.countdownTarget) : null;

  useEffect(() => {
    const c = canvasRef.current, box = boxRef.current;
    if (!c || !box) return;
    const r = box.getBoundingClientRect();
    c.width = r.width;
    c.height = r.height;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const g = ctx.createLinearGradient(0, 0, c.width, c.height);
    g.addColorStop(0, "#a8781f");
    g.addColorStop(0.35, "#e6c46a");
    g.addColorStop(0.5, "#fbeab4");
    g.addColorStop(0.68, "#d9ae4c");
    g.addColorStop(1, "#8a6a1f");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, c.width, c.height);
    const s = ctx.createLinearGradient(0, c.height, c.width, 0);
    s.addColorStop(0, "rgba(255,255,255,0)");
    s.addColorStop(0.5, "rgba(255,255,255,0.28)");
    s.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = s;
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.textAlign = "center";
    ctx.font = "600 13px 'Cinzel', serif";
    ctx.fillText("SCRATCH TO REVEAL THE DATES", c.width / 2, c.height / 2 - 4);
    ctx.font = "300 10px 'Cormorant Garamond', serif";
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.fillText("✦ tap and drag ✦", c.width / 2, c.height / 2 + 16);
  }, []);

  const reveal = () => {
    setRevealed(true);
    const c = canvasRef.current;
    if (c) { c.style.transition = "opacity 700ms ease"; c.style.opacity = "0"; c.style.pointerEvents = "none"; }
    const fire = (o: confetti.Options) =>
      confetti({ particleCount: 80, spread: 80, origin: { y: 0.5 }, colors: ["#d4af37", "#c1272d", "#f4d47a", "#fff5cc"], ...o });
    fire({ angle: 60, origin: { x: 0, y: 0.6 } });
    fire({ angle: 120, origin: { x: 1, y: 0.6 } });
    setTimeout(() => fire({ particleCount: 150, spread: 160, origin: { y: 0.4 } }), 300);
  };

  const check = () => {
    const c = canvasRef.current;
    if (!c || revealed) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const d = ctx.getImageData(0, 0, c.width, c.height).data;
    let clear = 0;
    for (let i = 3; i < d.length; i += 40) if (d[i] === 0) clear++;
    if (clear / (d.length / 40) > 0.5) reveal();
  };

  const scratch = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(e.clientX - r.left, e.clientY - r.top, 24, 0, Math.PI * 2);
    ctx.fill();
    check();
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-between px-4 pt-10 pb-24 overflow-hidden">
      <img src={media.saveTheDateBg} alt="" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: "50% 62%" }} />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80" />

      <div className="relative w-full max-w-md mx-auto space-y-3 animate-fade-up">
        <div className="text-center space-y-1">
          <span className="inline-block font-heading font-bold text-xs sm:text-sm tracking-[0.4em] text-maroon uppercase bg-cream/90 rounded-full px-4 py-1.5 shadow-[0_6px_20px_-6px_rgba(0,0,0,0.5)]">
            SAVE THE DATES
          </span>
          <h2 className="font-display text-2xl md:text-3xl text-white">{dates.subtitle}</h2>
        </div>
        <div
          ref={boxRef}
          className="relative mx-auto w-full max-w-[17rem] sm:max-w-xs aspect-[16/9] rounded-xl overflow-hidden shadow-[0_18px_60px_-18px_rgba(0,0,0,0.65)] border border-gold/50 bg-gradient-to-br from-cream via-white to-cream"
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <div className="font-display text-2xl sm:text-3xl text-shimmer-gold leading-none">{dates.days}</div>
            <div className="font-display text-base sm:text-lg text-maroon mt-0.5">{dates.monthYear}</div>
            <div className="mt-1 text-[9px] tracking-[0.3em] uppercase text-foreground/70">{dates.weekdays}</div>
          </div>
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full cursor-crosshair touch-none"
            onPointerDown={(e) => { drawing.current = true; (e.target as Element).setPointerCapture(e.pointerId); scratch(e); }}
            onPointerMove={(e) => { if (drawing.current) scratch(e); }}
            onPointerUp={() => { drawing.current = false; check(); }}
          />
        </div>
        {!revealed && (
          <div className="text-center">
            <button onClick={reveal} className="font-heading text-[10px] tracking-[0.3em] uppercase text-gold-soft hover:text-white transition underline underline-offset-4">
              or tap to reveal
            </button>
          </div>
        )}
      </div>

      {revealed && target && (
        <div className="relative w-full max-w-md mx-auto mt-auto animate-fade-up">
          <Countdown target={target} />
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent via-background/60 to-background" />
    </section>
  );
}
