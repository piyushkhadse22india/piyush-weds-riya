import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Music2, Pause } from "lucide-react";
import { media } from "../content";

export type MusicHandle = { start: () => void };

export const MusicPlayer = forwardRef<MusicHandle>((_, ref) => {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);

  useImperativeHandle(ref, () => ({
    start: () => {
      const a = audio.current;
      if (!a) return;
      a.volume = 0.55;
      a.play().then(() => { setPlaying(true); setVisible(true); }).catch(() => setVisible(true));
    },
  }));

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    a.load();
    const on = () => setPlaying(true);
    const off = () => setPlaying(false);
    a.addEventListener("play", on);
    a.addEventListener("pause", off);
    return () => { a.removeEventListener("play", on); a.removeEventListener("pause", off); };
  }, []);

  return (
    <>
      <audio ref={audio} src={media.song} loop preload="auto" />
      {visible && (
        <button
          onClick={() => { const a = audio.current; if (a) a.paused ? a.play().catch(() => {}) : a.pause(); }}
          aria-label={playing ? "Pause music" : "Play music"}
          className="fixed bottom-5 right-5 z-[60] w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-maroon to-rose text-white flex items-center justify-center shadow-[0_10px_30px_-5px_rgba(139,30,45,0.6)] border border-gold/50 backdrop-blur hover:scale-110 transition-transform animate-glow-pulse"
        >
          {playing ? <Pause className="w-5 h-5 md:w-6 md:h-6" /> : <Music2 className="w-5 h-5 md:w-6 md:h-6" />}
        </button>
      )}
    </>
  );
});
MusicPlayer.displayName = "MusicPlayer";
