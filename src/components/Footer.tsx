import { credit, families } from "../content";

export function Footer() {
  return (
    <footer className="relative pt-28 pb-16 px-6 text-center bg-gradient-to-b from-transparent via-cream to-cream">
      <div className="max-w-2xl mx-auto space-y-4 animate-fade-up">
        <p className="font-serif italic text-foreground/70">With love,</p>
        <h3 className="font-display text-4xl md:text-5xl text-shimmer-gold">{families}</h3>
        <div className="flex items-center justify-center gap-3 pt-2">
          <span className="h-px w-12 bg-gold/60" />
          <span className="text-gold">❦</span>
          <span className="h-px w-12 bg-gold/60" />
        </div>
        {credit.show && (
          <>
            <p className="font-heading text-[10px] md:text-xs tracking-[0.35em] uppercase text-foreground/60 pt-2">
              Designed &amp; Conceptualised by{" "}
              <a href={credit.url} target="_blank" rel="noopener noreferrer" className="text-maroon hover:text-rose transition-colors">
                {credit.name}
              </a>
            </p>
            {credit.phone && <p className="font-sans text-xs text-foreground/50 tracking-widest">{credit.phone}</p>}
          </>
        )}
      </div>
    </footer>
  );
}
