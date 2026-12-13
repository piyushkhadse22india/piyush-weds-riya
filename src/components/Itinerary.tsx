import { itinerary, itinerarySubtitle } from "../content";

type Item = (typeof itinerary)[number];

function Card({ name, time, place, icon, align }: Item & { align: "left" | "right" }) {
  return (
    <div
      className={`inline-flex items-center gap-3 rounded-2xl border border-gold/30 bg-white/60 backdrop-blur-sm px-4 py-3 shadow-[0_18px_50px_-30px_rgba(139,90,30,0.6)] ${
        align === "right" ? "md:flex-row-reverse md:text-right" : ""
      }`}
    >
      <span className="text-2xl md:text-3xl shrink-0">{icon}</span>
      <span className="min-w-0">
        <span className="block font-heading text-base md:text-lg tracking-[0.2em] uppercase text-maroon">{name}</span>
        <span className="block font-serif italic text-base md:text-lg text-maroon">{time}</span>
        {place ? <span className="block font-serif text-sm md:text-base text-maroon mt-0.5">📍 {place}</span> : null}
      </span>
    </div>
  );
}

export function Itinerary() {
  return (
    <section className="relative px-5 py-28 overflow-hidden bg-gradient-to-b from-background via-cream to-background">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle at 8% 10%, oklch(0.9 0.06 20 / 0.35), transparent 45%), radial-gradient(circle at 92% 25%, oklch(0.9 0.05 140 / 0.3), transparent 45%), radial-gradient(circle at 12% 85%, oklch(0.88 0.07 350 / 0.3), transparent 45%), radial-gradient(circle at 88% 92%, oklch(0.9 0.05 120 / 0.3), transparent 45%)",
        }}
      />
      <span className="pointer-events-none absolute top-6 left-4 text-4xl md:text-6xl opacity-30 select-none">🌸</span>
      <span className="pointer-events-none absolute top-10 right-5 text-3xl md:text-5xl opacity-25 select-none">🌿</span>
      <span className="pointer-events-none absolute bottom-8 left-6 text-3xl md:text-5xl opacity-25 select-none">🌿</span>
      <span className="pointer-events-none absolute bottom-6 right-4 text-4xl md:text-6xl opacity-30 select-none">🌸</span>
      <div className="relative max-w-3xl mx-auto">
        <div className="text-center animate-fade-up">
          <span className="font-heading text-xs tracking-[0.4em] text-gold uppercase">Wedding Itinerary</span>
          <h2 className="font-display text-4xl md:text-5xl text-maroon mt-2">The Weekend</h2>
          <p className="font-serif italic text-foreground/70 mt-3">{itinerarySubtitle}</p>
          <div className="flex items-center justify-center gap-3 pt-5">
            <span className="h-px w-12 bg-gold/60" />
            <span className="text-gold">❦</span>
            <span className="h-px w-12 bg-gold/60" />
          </div>
        </div>
        <div className="relative mt-12">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-gold/60 to-transparent" />
          <ol className="space-y-10">
            {itinerary.map((e, i) => {
              const odd = i % 2 === 1;
              return (
                <li
                  key={e.name}
                  className="relative grid grid-cols-[3rem_minmax(0,1fr)] md:grid-cols-2 items-center gap-4 animate-fade-up"
                  style={{ animationDelay: `${i * 0.12}s` }}
                >
                  <span className="absolute left-6 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gold shadow-[0_0_0_5px_oklch(0.85_0.08_82/0.35)]" />
                  {odd ? (
                    <>
                      <div className="hidden md:block" />
                      <div className="col-start-2 md:col-start-2 md:pl-10 text-left"><Card {...e} align="left" /></div>
                    </>
                  ) : (
                    <>
                      <div className="col-start-2 md:col-start-1 md:pr-10 md:text-right text-left"><Card {...e} align="right" /></div>
                      <div className="hidden md:block" />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
