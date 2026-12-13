import { useRef, useState } from "react";
import { IntroVideo, Landing } from "./components/Intro";
import { MusicPlayer, type MusicHandle } from "./components/MusicPlayer";
import { Hero } from "./components/Hero";
import { SaveTheDate } from "./components/SaveTheDate";
import { Venue } from "./components/Venue";
import { Functions } from "./components/Functions";
import { Rsvp } from "./components/Rsvp";
import { Itinerary } from "./components/Itinerary";
import { Gallery } from "./components/Gallery";
import { Footer } from "./components/Footer";

export default function App() {
  const [stage, setStage] = useState<"landing" | "video" | "content">("landing");
  const music = useRef<MusicHandle>(null);
  return (
    <div className="bg-background">
      <MusicPlayer ref={music} />
      {stage === "landing" && <Landing onOpen={() => { music.current?.start(); setStage("video"); }} />}
      {stage === "video" && <IntroVideo onEnd={() => setStage("content")} />}
      {stage === "content" && (
        <main className="animate-fade-in-slow [&>*]:relative">
          <Hero />
          <div className="-mt-24"><SaveTheDate /></div>
          <div className="-mt-24"><Venue /></div>
          <div className="-mt-24"><Functions /></div>
          <Rsvp />
          <Itinerary />
          <Gallery />
          <div className="-mt-20"><Footer /></div>
        </main>
      )}
    </div>
  );
}
