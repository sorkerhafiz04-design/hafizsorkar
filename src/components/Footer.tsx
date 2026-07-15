"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";
import { Mail, ArrowUp } from "lucide-react";

const socials = [
  { Icon: FaGithub,   href: "https://github.com",               label: "GitHub"   },
  { Icon: FaLinkedin, href: "https://linkedin.com",             label: "LinkedIn" },
  { Icon: FaFacebook, href: "https://facebook.com",             label: "Facebook" },
  { Icon: Mail,       href: "mailto:hafizsorkar@gmail.com",     label: "Email"    },
];

const navLinks = ["Home", "About", "Projects", "Experience", "Contact"];

export default function Footer() {
  const scrollToTop = () => {
    (window as any).lenisInstance
      ? (window as any).lenisInstance.scrollTo(0)
      : window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/5 pt-14 pb-8 px-6 md:px-12 overflow-hidden">
      {/* ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#7C3AED]/6 blur-[100px] pointer-events-none rounded-full -translate-y-1/2" />

      <div className="section-divider mb-14 max-w-5xl mx-auto" />

      <div className="max-w-7xl mx-auto space-y-10">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-black font-heading tracking-widest shimmer-text mb-3">
              HAFIZ SORKAR
            </h3>
            <p className="text-xs text-[#94A3B8] leading-relaxed font-sans max-w-xs">
              Full Stack Web Developer crafting world-class digital experiences from Bangladesh.
            </p>
          </div>

          {/* Quick links */}
          <div className="flex flex-col gap-2">
            <p className="text-[9px] font-mono tracking-[0.35em] text-[#94A3B8]/60 uppercase mb-2">Navigation</p>
            {navLinks.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-xs text-[#94A3B8] hover:text-[#00E5FF] transition-colors duration-300 font-sans w-fit"
              >
                {l}
              </a>
            ))}
          </div>

          {/* Socials */}
          <div>
            <p className="text-[9px] font-mono tracking-[0.35em] text-[#94A3B8]/60 uppercase mb-4">Social</p>
            <div className="flex gap-3">
              {socials.map(({ Icon, href, label }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/7 flex items-center justify-center text-[#94A3B8] hover:text-[#00E5FF] hover:border-[#00E5FF]/25 hover:bg-[#00E5FF]/5 transition-all duration-300 shadow-lg"
                >
                  <Icon size={14} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-white/5">
          <p className="text-[10px] text-[#94A3B8]/50 font-mono tracking-wide">
            © {new Date().getFullYear()} Hafiz Sorkar — All rights reserved.
          </p>
          <p className="text-[10px] text-[#94A3B8]/40 font-mono tracking-wide flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-green-400/60" />
            Built with Next.js 15 · Three.js · Framer Motion
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(0,229,255,0.3)" }}
            whileTap={{ scale: 0.9 }}
            className="w-9 h-9 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/20 flex items-center justify-center text-[#00E5FF] cursor-pointer"
          >
            <ArrowUp size={14} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
