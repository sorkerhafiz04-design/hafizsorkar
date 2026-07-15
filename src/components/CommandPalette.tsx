"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Home, User, Folder, Briefcase, Mail, Music, Sparkles, Terminal } from "lucide-react";
import confetti from "canvas-confetti";

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  const navigateTo = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      if ((window as any).lenisInstance) {
        (window as any).lenisInstance.scrollTo(element);
      } else {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const toggleMusic = () => {
    setIsOpen(false);
    const event = new CustomEvent("toggle-audio");
    window.dispatchEvent(event);
  };

  const triggerEasterEgg = () => {
    setIsOpen(false);
    
    // Confetti burst
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#00E5FF", "#7C3AED", "#38BDF8", "#ffffff"],
    });

    // Spinning effect on page body
    const mainEl = document.querySelector("main");
    if (mainEl) {
      mainEl.style.transition = "transform 1.5s cubic-bezier(0.2, 0.8, 0.2, 1)";
      mainEl.style.transform = "rotate(360deg)";
      setTimeout(() => {
        mainEl.style.transition = "none";
        mainEl.style.transform = "none";
      }, 1500);
    }
  };

  const options = [
    { id: "home", label: "Go to Home Section", icon: Home, action: () => navigateTo("home") },
    { id: "about", label: "Go to About Me Section", icon: User, action: () => navigateTo("about") },
    { id: "projects", label: "Go to Projects Section", icon: Folder, action: () => navigateTo("projects") },
    { id: "experience", label: "Go to Experience & Skills Section", icon: Briefcase, action: () => navigateTo("experience") },
    { id: "contact", label: "Go to Contact Section", icon: Mail, action: () => navigateTo("contact") },
    { id: "music", label: "Toggle Background Music", icon: Music, action: toggleMusic },
    { id: "easteregg", label: "Trigger Easter Egg (Confetti Spin)", icon: Sparkles, action: triggerEasterEgg },
  ];

  const filtered = options.filter((opt) =>
    opt.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      {/* Floating terminal trigger tag */}
      <div className="fixed bottom-6 left-6 z-[90] hidden md:block">
        <button
          onClick={() => setIsOpen(true)}
          className="glass-card text-xs text-[#94A3B8] hover:text-[#00E5FF] hover:border-[#00E5FF]/30 px-3.5 py-2 rounded-full flex items-center gap-2 transition duration-300 border border-white/5 shadow-xl bg-slate-950/80 cursor-pointer"
        >
          <Terminal size={13} className="text-[#00E5FF]" />
          <span>Console</span>
          <kbd className="bg-white/10 px-1.5 py-0.5 rounded text-[10px] font-mono border border-white/5">Ctrl</kbd>
          <span>+</span>
          <kbd className="bg-white/10 px-1.5 py-0.5 rounded text-[10px] font-mono border border-white/5">K</kbd>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
            {/* Backdrop blur layer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />

            {/* Console dialogue card */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", duration: 0.35 }}
              className="relative w-full max-w-lg glass-card rounded-2xl border border-white/10 bg-slate-950/90 p-4 shadow-2xl overflow-hidden pointer-events-auto"
            >
              {/* Top Accent Gradient */}
              <div className="absolute -top-12 -left-12 w-36 h-36 bg-gradient-to-br from-[#00E5FF]/20 to-[#7C3AED]/20 blur-2xl pointer-events-none" />

              <div className="flex items-center gap-2.5 border-b border-white/10 pb-3 mb-3">
                <Search size={18} className="text-[#00E5FF]" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Type a command or jump to section..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full bg-transparent border-0 outline-none text-white placeholder-slate-400 text-sm font-sans"
                />
              </div>

              <div className="max-h-64 overflow-y-auto pr-1 space-y-1">
                {filtered.length > 0 ? (
                  filtered.map((opt) => {
                    const IconComp = opt.icon;
                    return (
                      <button
                        key={opt.id}
                        onClick={opt.action}
                        className="w-full flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-left text-sm text-[#94A3B8] hover:text-[#00E5FF] hover:bg-white/5 transition duration-200 group cursor-pointer"
                      >
                        <IconComp size={16} className="group-hover:text-[#00E5FF] transition duration-200" />
                        <span className="flex-1 font-sans">{opt.label}</span>
                        <span className="text-[10px] opacity-0 group-hover:opacity-100 font-mono text-[#7C3AED] transition duration-200">
                          ↵ Enter
                        </span>
                      </button>
                    );
                  })
                ) : (
                  <div className="text-center py-8 text-xs text-[#94A3B8]">
                    No search results match &ldquo;{query}&rdquo;
                  </div>
                )}
              </div>

              <div className="border-t border-white/5 pt-3 mt-3 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span>Navigate and execute actions</span>
                <span>ESC to exit</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
