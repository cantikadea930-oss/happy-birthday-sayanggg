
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
  const audioRef = useRef<HTMLAudioElement>(null);
  const unlockedRef = useRef(false);

  const unlockAudio = () => {
    const audio = audioRef.current;
    if (!audio || unlockedRef.current || showGallery) return;
    unlockedRef.current = true;
    audio.muted = true;
    audio.play().then(() => {
      audio.pause();
      audio.currentTime = 0;
      audio.muted = false;
    }).catch(() => {
      audio.muted = false;
      unlockedRef.current = false;
    });
  };

  const handleComplete = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.muted = false;
      audio.play().catch(() => {});
    }
    setShowGallery(true);
  };

  return (
    <main
      className="w-screen h-screen bg-[#000010]"
      onPointerDown={unlockAudio}
    >
      <audio ref={audioRef} src="/pretty.mp3" loop preload="auto" className="hidden" />
      {!showGallery ? (
        <InteractionFlow onComplete={handleComplete} />
      ) : (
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
      )}
    </main>
  );
}
