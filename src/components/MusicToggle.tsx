"use client";

import { useEffect, useState, useRef } from "react";
import { VolumeX } from "lucide-react";
import { motion } from "framer-motion";

export default function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainNodeRef = useRef<GainNode | null>(null);

  const startAmbientSynth = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!audioCtxClassAvailable()) return;
      
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // Create main gain node for volume controls
      const mainGain = ctx.createGain();
      mainGain.gain.setValueAtTime(0, ctx.currentTime);
      // smooth fade in to protect users' ears
      mainGain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 2.5);
      mainGain.connect(ctx.destination);
      gainNodeRef.current = mainGain;

      // Warm analog low-pass filter
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(320, ctx.currentTime);
      filter.connect(mainGain);

      // Minor 7th cosmic chord frequency list (C3, G3, Bb3, D4, Eb4, G4)
      const notes = [130.81, 196.00, 233.08, 293.66, 311.13, 392.00];
      const oscillators: OscillatorNode[] = [];

      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        osc.type = "triangle"; // triangle waves sound like soft flute/synthesizers
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        // Individual gain nodes to modulate volumes
        const oscGain = ctx.createGain();
        // stagger initial values
        const initialVol = 0.05 + (index % 3) * 0.05;
        oscGain.gain.setValueAtTime(initialVol, ctx.currentTime);
        
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start(0);
        oscillators.push(osc);

        // Staggered volume modulation for a breathing drone texture
        const breathingModulator = () => {
          if (!gainNodeRef.current) return;
          const now = ctx.currentTime;
          const targetVol = 0.03 + Math.random() * 0.12;
          oscGain.gain.linearRampToValueAtTime(targetVol, now + 3 + Math.random() * 4);
          setTimeout(breathingModulator, 5000 + Math.random() * 3000);
        };
        setTimeout(breathingModulator, 1500);
      });

      oscillatorsRef.current = oscillators;
    } catch (err) {
      console.warn("Web Audio API is not supported or failed to initialize", err);
    }
  };

  const audioCtxClassAvailable = () => {
    return typeof window !== "undefined" && (window.hasOwnProperty("AudioContext") || (window as any).hasOwnProperty("webkitAudioContext"));
  };

  const stopAmbientSynth = () => {
    const ctx = audioCtxRef.current;
    const gainNode = gainNodeRef.current;
    
    if (gainNode && ctx) {
      try {
        gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.2);
        setTimeout(() => {
          oscillatorsRef.current.forEach((osc) => {
            try { osc.stop(); } catch (e) {}
          });
          oscillatorsRef.current = [];
          try { ctx.close(); } catch (e) {}
          audioCtxRef.current = null;
          gainNodeRef.current = null;
        }, 1300);
      } catch (err) {
        console.warn("Failed to stop ambient audio cleanly", err);
      }
    }
  };

  const handleToggle = () => {
    if (isPlaying) {
      stopAmbientSynth();
      setIsPlaying(false);
    } else {
      startAmbientSynth();
      setIsPlaying(true);
    }
  };

  // Sync listening triggers from CommandPalette toggle-audio events
  useEffect(() => {
    const handleEvent = () => {
      handleToggle();
    };
    window.addEventListener("toggle-audio", handleEvent);
    return () => {
      window.removeEventListener("toggle-audio", handleEvent);
      stopAmbientSynth();
    };
  }, [isPlaying]);

  const barVariants = {
    animate: (custom: number) => ({
      scaleY: [0.3, 1.2, 0.3],
      transition: {
        duration: 0.6,
        repeat: Infinity,
        repeatType: "reverse" as const,
        delay: custom * 0.15,
        ease: "easeInOut" as const,
      },
    }),
  };

  return (
    <div className="fixed bottom-6 right-6 z-[90]">
      <button
        onClick={handleToggle}
        className="glass-card w-11 h-11 rounded-full flex items-center justify-center text-[#94A3B8] hover:text-[#00E5FF] hover:border-[#00E5FF]/30 transition duration-300 border border-white/5 shadow-xl bg-slate-950/80 cursor-pointer pointer-events-auto"
        aria-label="Toggle ambient soundtrack"
      >
        {isPlaying ? (
          <div className="flex items-end gap-[3px] h-4 justify-center">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                custom={i}
                variants={barVariants}
                animate="animate"
                className="w-[3px] bg-[#00E5FF] origin-bottom rounded-t-sm"
                style={{ height: "16px" }}
              />
            ))}
          </div>
        ) : (
          <VolumeX size={18} />
        )}
      </button>
    </div>
  );
}
