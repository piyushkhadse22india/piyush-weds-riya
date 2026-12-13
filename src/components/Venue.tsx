import { MapPin, Navigation } from "lucide-react";
import { media, venue } from "../content";

export function Venue() {
  const href = venue.mapsUrl || undefined;
  return (
    <section className="relative px-6 pt-32 pb-32 bg-gradient-to-b from-transparent via-cream to-background">
      <div className="max-w-4xl mx-auto space-y-8 animate-fade-up">
        <div className="text-center">
          <span className="font-heading text-xs tracking-[0.4em] text-gold uppercase">Venue &amp; Location</span>
          <h2 className="font-display text-4xl md:text-5xl text-maroon mt-2">Where They Say I Do</h2>
          <p className="font-serif italic text-foreground/70 mt-3">Join us at our beautifully decorated venue</p>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group block relative rounded-2xl overflow-hidden border border-gold/40 shadow-[0_25px_80px_-30px_rgba(139,90,30,0.45)]"
        >
          {media.venuePhoto ? (
            <img
              src={media.venuePhoto}
              alt={`${venue.name}, the wedding venue`}
              loading="lazy"
              className="w-full h-[280px] md:h-[440px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-[280px] md:h-[440px] bg-gradient-to-br from-gold-soft via-cream to-rose/40 flex items-start justify-center pt-10">
              <span className="font-heading text-[10px] tracking-[0.3em] uppercase text-maroon/60">Venue photo coming soon</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 p-6 text-center">
            <h3 className="font-display text-2xl md:text-3xl text-white drop-shadow">{venue.name}</h3>
            <p className="font-serif italic text-white/85 text-sm md:text-base mt-1">{venue.place}</p>
          </div>
        </a>
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 font-serif text-foreground/80">
            <MapPin className="w-4 h-4 text-gold" />
          </div>
          <div>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-maroon to-rose text-white px-8 py-3 font-heading tracking-[0.2em] text-xs uppercase shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
            >
              <Navigation className="w-4 h-4" /> Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
