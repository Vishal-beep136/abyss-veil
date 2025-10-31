// components/MusicToggle.tsx
"use client";

import { Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";
import { useBgmAudio } from "@/context/BgmAudioContext";

export default function BgmMusicToggle() {
  const { isPlaying, togglePlay } = useBgmAudio();

  return (
    <motion.button
      onClick={() => togglePlay()}
      className="fixed top-4 right-4 z-50 bg-black/60 p-3 rounded-full text-white hover:bg-black/80 transition"
      whileTap={{ scale: 0.9 }}
      aria-label="Toggle music"
    >
      {isPlaying ? <Volume2 size={22} /> : <VolumeX size={22} />}
    </motion.button>
  );
}
