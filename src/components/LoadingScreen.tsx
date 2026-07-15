"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded]  = useState(false);
  const [phase, setPhase]        = useState<"counting" | "done">("counting");

  useEffect(() => {
    const duration  = 1800;
    const interval  = 16;
    const step      = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          setPhase("done");
          setTimeout(() => setIsLoaded(true), 500);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const pct = Math.floor(progress);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          exit={{ clipPath: "inset(0 0 100% 0)", opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 bg-[#050816] z-[9999] flex flex-col items-center justify-center overflow-hidden"
        >

          {/* ── Grid lines ── */}
          <div className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,229,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.04) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          {/* ── Corner accents ── */}
          {["top-4 left-4", "top-4 right-4", "bottom-4 left-4", "bottom-4 right-4"].map((pos, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 0.4, scale: 1 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`absolute ${pos} w-10 h-10 border-[#00E5FF]/30`}
              style={{
                borderTopWidth:    pos.includes("top")    ? 1 : 0,
                borderBottomWidth: pos.includes("bottom") ? 1 : 0,
                borderLeftWidth:   pos.includes("left")   ? 1 : 0,
                borderRightWidth:  pos.includes("right")  ? 1 : 0,
              }}
            />
          ))}

          {/* ── Glow orb ── */}
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.35, 0.15] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-80 h-80 rounded-full pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(0,229,255,0.2) 0%, transparent 70%)",
              filter: "blur(40px)",
            }}
          />

          {/* ── Logo ── */}
          <div className="relative mb-10">
            <motion.h1
              initial={{ opacity: 0, y: 30, letterSpacing: "0.1em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.35em" }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
              className="text-3xl md:text-5xl font-black font-heading shimmer-text text-center select-none"
            >
              HAFIZ SORKAR
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-center text-[10px] font-mono tracking-[0.4em] text-[#94A3B8]/60 uppercase mt-2"
            >
              Full Stack Web Developer
            </motion.p>
          </div>

          {/* ── Progress bar ── */}
          <div className="w-64 md:w-80 space-y-2">
            <div className="flex justify-between text-[9px] font-mono tracking-widest text-[#94A3B8]/60">
              <motion.span
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              >
                INITIALIZING CORE SYSTEMS
              </motion.span>
              <span className="text-[#00E5FF]">{pct}%</span>
            </div>

            {/* Track */}
            <div className="w-full h-[3px] rounded-full overflow-hidden bg-white/5 border border-white/5">
              <motion.div
                className="h-full rounded-full relative overflow-hidden"
                style={{ width: `${progress}%`, background: "linear-gradient(90deg,#00E5FF,#7C3AED)" }}
              >
                {/* Shimmer sweep */}
                <motion.div
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 1.0, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                />
              </motion.div>
            </div>

            {/* Segment dots */}
            <div className="flex justify-between mt-1">
              {[0, 25, 50, 75, 100].map((mark) => (
                <motion.div
                  key={mark}
                  animate={pct >= mark ? { backgroundColor: "#00E5FF", boxShadow: "0 0 6px #00E5FF" } : {}}
                  className="w-1 h-1 rounded-full bg-white/10"
                  transition={{ duration: 0.3 }}
                />
              ))}
            </div>
          </div>

          {/* ── Footer ── */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.25 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-8 text-[8px] font-mono tracking-[0.5em] text-white uppercase"
          >
            Crafted for World-Class Interaction
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
