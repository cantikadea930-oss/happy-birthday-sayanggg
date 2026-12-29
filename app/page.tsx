"use client";

import { useRef, useState } from "react";
import InteractionFlow from "@/components/InteractionFlow";
import DomeGallery from "@/components/DomeGallery";

const userImages = [
  { src: "/1.jpeg", alt: "Memory 1" },
  { src: "/2.jpeg", alt: "Memory 2" },
  { src: "/3.jpeg", alt: "Memory 3" },
  { src: "/4.jpeg", alt: "Memory 4" },
  { src: "/5.jpeg", alt: "Memory 5" },
  { src: "/6.jpeg", alt: "Memory 6" },
  { src: "/7.jpeg", alt: "Memory 7" },
  { src: "/8.jpeg", alt: "Memory 8" },
  { src: "/9.jpeg", alt: "Memory 9" },
];

export default function Home() {
  const [showGallery, setShowGallery] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const startedRef = useRef(false);

  const startMuted = () => {
    const audio = audioRef.current;
    if (!audio || startedRef.current) return;
    startedRef.current = true;
    audio.muted = true;
    audio.play().catch(() => {
      startedRef.current = false;
    });
  };

  const handleComplete = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = 0;
      audio.muted = false;
      audio.play().catch(() => {});
    }
    setShowGallery(true);
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = false;
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  return (
    <main
      className="w-screen h-screen bg-[#000010]"
      onPointerDown={startMuted}
    >
      <audio
        ref={audioRef}
        src="/pretty.mp3"
        loop
        preload="auto"
        className="hidden"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      {!showGallery ? (
        <InteractionFlow onFlowComplete={handleComplete} />
      ) : (
        <>
          <DomeGallery
            images={userImages}
            fit={0.8}
            minRadius={600}
            maxVerticalRotationDeg={0}
            segments={34}
            dragDampening={2}
            grayscale={false}
            autoRotationSpeed={0.1}
          />
          <button
            onClick={toggleMusic}
            className="fixed bottom-5 right-5 z-50 w-11 h-11 rounded-full bg-white/15 text-white backdrop-blur-md border border-white/25 text-lg"
          >
            {isPlaying ? "♪" : "▶"}
          </button>
        </>
      )}
    </main>
  );
}
