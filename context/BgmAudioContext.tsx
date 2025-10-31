// context/AudioContext.tsx
"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
} from "react";

interface BgmAudioContextType {
  isPlaying: boolean;
  volume: number;
  togglePlay: (state?: "play" | "pause") => void;
  setVolume: (v: number) => void;
}

const BgmAudioContext = createContext<BgmAudioContextType | null>(null);

export const useBgmAudio = () => {
  const ctx = useContext(BgmAudioContext);
  if (!ctx)
    throw new Error("useBgmAudio must be used within a BgmAudioProvider");
  return ctx;
};

export const BgmAudioProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7); // Reduce default volume
  const playTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize audio once with performance optimizations
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    // Optimize audio settings for performance
    audio.volume = volume;
    audio.loop = true;
    audio.preload = "metadata"; // Changed from "auto" to reduce initial load
    
    // Add error handling
    audio.addEventListener('error', (e) => {
      console.warn('Audio loading error:', e);
    });
    
    return () => {
      if (playTimeoutRef.current) {
        clearTimeout(playTimeoutRef.current);
      }
    };
  }, [volume]);

  // Debounced volume sync to prevent excessive updates
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    const updateVolume = () => {
      audio.volume = Math.max(0, Math.min(1, volume));
    };
    
    // Debounce volume updates
    if (playTimeoutRef.current) {
      clearTimeout(playTimeoutRef.current);
    }
    
    playTimeoutRef.current = setTimeout(updateVolume, 16); // ~60fps
    
    return () => {
      if (playTimeoutRef.current) {
        clearTimeout(playTimeoutRef.current);
      }
    };
  }, [volume]);

  // Optimized play/pause with user gesture handling
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    const handlePlayState = async () => {
      try {
        if (isPlaying) {
          // Only play if audio is ready
          if (audio.readyState >= 2) {
            await audio.play();
          }
        } else {
          audio.pause();
        }
      } catch (error) {
        console.warn('Audio play/pause error:', error);
        // Reset playing state on error
        setIsPlaying(false);
      }
    };
    
    // Debounce play/pause to prevent rapid state changes
    if (playTimeoutRef.current) {
      clearTimeout(playTimeoutRef.current);
    }
    
    playTimeoutRef.current = setTimeout(handlePlayState, 50);
    
    return () => {
      if (playTimeoutRef.current) {
        clearTimeout(playTimeoutRef.current);
      }
    };
  }, [isPlaying]);

  const togglePlay = useCallback((state?: "play" | "pause") => {
    setIsPlaying((prev) => {
      if (state === undefined) {
        return !prev;
      } else {
        return state === "play";
      }
    });
  }, []);

  const setVolumeOptimized = useCallback((v: number) => {
    setVolume(Math.max(0, Math.min(1, v)));
  }, []);

  return (
    <BgmAudioContext.Provider
      value={{ 
        isPlaying, 
        volume, 
        togglePlay, 
        setVolume: setVolumeOptimized 
      }}
    >
      {children}
      <audio 
        ref={audioRef} 
        src="/bgm-2.mp3" 
        loop 
        preload="metadata"
        hidden 
        playsInline // Optimize for mobile
      />
    </BgmAudioContext.Provider>
  );
};
