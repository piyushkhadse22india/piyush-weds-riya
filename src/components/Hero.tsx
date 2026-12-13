import { couple, media, parents, text } from "../content";

export function Hero() {
  return (
    <section className="relative flex h-[100svh] min-h-[100svh] items-stretch justify-center overflow-hidden bg-gradient-to-b from-cream via-background to-transparent px-4 sm:px-5">
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, oklch(0.85 0.08 82 / 0.4), transparent 50%), radial-gradient(circle at 80% 80%, oklch(0.62 0.14 20 / 0.15), transparent 50%)",
        }}
      />
      <div className="relative flex h-full w-full max-w-3xl flex-col items-center justify-between pt-[clamp(1.75rem,5svh,3.5rem)] pb-[clamp(6rem,19svh,9rem)] text-center animate-fade-up">
        <div className="flex w-full flex-col items-center gap-[clamp(1rem,3.4svh,2rem)]">
          <img
            src={media.ganesha}
            alt="Shree Ganesha"
            className="h-[clamp(7.5rem,19svh,12rem)] w-auto shrink-0 object-contain animate-fade-in-slow"
          />
          <p className="whitespace-nowrap font-heading text-[0.72rem] font-medium uppercase tracking-[0.38em] text-gold animate-fade-in-slow sm:text-sm sm:tracking-[0.42em] md:text-base">
            Wedding Invitation
          </p>
        </div>

        <div className="flex w-full flex-col items-center gap-[clamp(0.75rem,2.4svh,1.5rem)]">
          <p className="font-serif text-[1rem] leading-tight text-foreground/85 sm:text-lg md:text-xl">{text.together}</p>
          <div className="flex w-full flex-col items-center gap-[0.5svh] sm:gap-[0.8vh]">
            <p className="whitespace-nowrap font-display text-[clamp(0.78rem,3.7vw,1.6rem)] leading-snug tracking-normal text-maroon">
              {parents.lineOne.a}
              <span className="mx-1.5 text-gold italic">&amp;</span>
              {parents.lineOne.b}
            </p>
            <p className="font-display text-[clamp(0.78rem,3.7vw,1.6rem)] leading-snug text-shimmer-gold">✦</p>
            <p className="font-display text-[clamp(0.78rem,3.7vw,1.6rem)] leading-snug text-maroon">
              {parents.lineTwo.a}
              <span className="mx-1.5 text-gold italic">&amp;</span>
              {parents.lineTwo.b}
            </p>
          </div>
          <p className="mx-auto max-w-2xl px-1 font-serif text-[0.82rem] leading-snug text-foreground/80 sm:text-base md:text-lg">
            {text.request}
          </p>
        </div>

        <div className="animate-scale-fade">
          <h1 className="pb-[0.18em] font-display text-[clamp(3rem,14.5vw,7.5rem)] leading-[1.12] text-shimmer-gold">
            {couple.first} <span className="align-middle text-[0.4em]">✦</span> {couple.second}
          </h1>
          <div className="flex items-center justify-center gap-2 -mt-1">
            <span className="h-px w-12 sm:w-16 bg-gold/70" />
            <span className="text-gold text-sm sm:text-base">✦</span>
            <span className="h-px w-12 sm:w-16 bg-gold/70" />
          </div>
        </div>

        <p className="mx-auto max-w-xl px-2 font-serif text-[0.82rem] leading-snug text-foreground/75 sm:text-base md:text-lg">
          {text.blessing}
        </p>
      </div>
    </section>
  );
}
