import { useEffect, useRef, useState } from "react";
import { Heart } from "lucide-react";
import { media } from "../content";

export function Landing({ onOpen }: { onOpen: () => void }) {
  return (
    <div className="fixed inset-0 z-50 animate-fade-in-slow">
      <img
        src={media.landingIllustration}
        alt="Couple invitation illustration"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: "50% 72%" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30" />
      <div className="absolute inset-0 flex items-end justify-center pb-16 md:pb-20">
        <button
          onClick={onOpen}
          aria-label="Open the invitation"
          className="group flex flex-col items-center gap-3 cursor-pointer focus:outline-none"
        >
          <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white flex items-center justify-center animate-glow-pulse transition-transform group-hover:scale-110">
            <Heart className="w-7 h-7 md:w-8 md:h-8 fill-rose text-rose" />
          </span>
          <span className="font-heading text-sm md:text-base tracking-[0.3em] uppercase text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
            Open the Invitation
          </span>
        </button>
      </div>
    </div>
  );
}

export function IntroVideo({ onEnd }: { onEnd: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    ref.current?.play().catch(() => {});
  }, []);
  const finish = () => {
    if (leaving) return;
    setLeaving(true);
    setTimeout(onEnd, 900);
  };
  return (
    <div
      className="fixed inset-0 z-50 bg-black transition-opacity duration-[900ms]"
      style={{ opacity: leaving ? 0 : 1 }}
    >
      <video
        ref={ref}
        src={media.introVideo}
        autoPlay
        playsInline
        muted
        onEnded={finish}
        onError={finish}
        className="w-full h-full object-cover"
      />
      <button
        onClick={finish}
        className="absolute top-[max(1.25rem,env(safe-area-inset-top))] right-5 z-10 rounded-full border border-white/50 bg-black/35 backdrop-blur px-5 py-2 text-[11px] tracking-[0.3em] uppercase text-white shadow-lg hover:bg-black/55 transition"
      >
        Skip
      </button>
    </div>
  );
}
