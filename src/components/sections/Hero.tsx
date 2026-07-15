"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Mail, ArrowRight, Download, ChevronDown } from "lucide-react";
import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";
import dynamic from "next/dynamic";

const HeroWorkspace = dynamic(() => import("../3d/HeroWorkspace"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-14 h-14 border-2 border-[#00E5FF]/20 border-t-[#00E5FF] rounded-full animate-spin" />
    </div>
  ),
});

/* ── animated counter hook ── */
function useCounter(target: number, duration = 1800) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      setCount(Math.floor(start));
      if (start >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return { count, ref };
}

/* ── split-text letter stagger ── */
const LETTER_VARIANTS = {
  hidden: { opacity: 0, y: 60, rotateX: -40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      delay: i * 0.04,
      duration: 0.55,
      ease: [0.23, 1, 0.32, 1] as const,
    },
  }),
};

function SplitText({ text, className }: { text: string; className?: string }) {
  return (
    <span className={`inline-flex flex-wrap ${className}`} style={{ perspective: 600 }}>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          custom={i}
          variants={LETTER_VARIANTS}
          initial="hidden"
          animate="visible"
          style={{ display: "inline-block", whiteSpace: ch === " " ? "pre" : "normal" }}
        >
          {ch === " " ? "\u00a0" : ch}
        </motion.span>
      ))}
    </span>
  );
}

/* ── magnetic button ── */
function MagneticButton({
  children,
  className,
  onClick,
  href,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  href?: string;
}) {
  const btnRef = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) * 0.35;
    const dy = (e.clientY - rect.top - rect.height / 2) * 0.35;
    btnRef.current.style.transform = `translate(${dx}px, ${dy}px) scale(1.04)`;
  };

  const handleMouseLeave = () => {
    if (btnRef.current)
      btnRef.current.style.transform = "translate(0,0) scale(1)";
  };

  return (
    <a
      ref={btnRef}
      href={href ?? "#"}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`magnetic-btn transition-transform duration-300 ease-out ${className}`}
      style={{ willChange: "transform" }}
    >
      {children}
    </a>
  );
}

export default function Hero() {
  /* typewriter */
  const words = [
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Three.js Enthusiast",
    "UI/UX Lover",
  ];
  const [wordIndex, setWordIndex] = useState(0);
  const [subIndex, setSubIndex]   = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typedText, setTypedText]  = useState("");

  useEffect(() => {
    if (subIndex === words[wordIndex].length + 1 && !isDeleting) {
      const t = setTimeout(() => setIsDeleting(true), 1400);
      return () => clearTimeout(t);
    }
    if (subIndex === 0 && isDeleting) {
      setIsDeleting(false);
      setWordIndex((p) => (p + 1) % words.length);
      return;
    }
    const t = setTimeout(
      () => setSubIndex((p) => p + (isDeleting ? -1 : 1)),
      isDeleting ? 35 : 90
    );
    return () => clearTimeout(t);
  }, [subIndex, isDeleting, wordIndex]);

  useEffect(() => {
    setTypedText(words[wordIndex].substring(0, subIndex));
  }, [subIndex, wordIndex]);

  /* counters */
  const years      = useCounter(3);
  const projects   = useCounter(20);
  const clients    = useCounter(100);

  const scrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    (window as any).lenisInstance
      ? (window as any).lenisInstance.scrollTo(el)
      : el.scrollIntoView({ behavior: "smooth" });
  };

  const socials = [
    { Icon: FaGithub,   href: "https://github.com",                  label: "GitHub"   },
    { Icon: FaLinkedin, href: "https://linkedin.com",                 label: "LinkedIn" },
    { Icon: FaFacebook, href: "https://facebook.com",                 label: "Facebook" },
    { Icon: Mail,       href: "mailto:hafizsorkar@gmail.com",         label: "Email"    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center py-24 px-6 md:px-12 overflow-hidden"
    >
      {/* ── ambient glow spots ── */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#00E5FF]/6 blur-[180px] pointer-events-none rounded-full -translate-x-1/3" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#7C3AED]/6 blur-[180px] pointer-events-none rounded-full translate-x-1/3" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-10 relative z-10">

        {/* ════ LEFT COL ════ */}
        <div className="lg:col-span-7 flex flex-col">

          {/* availability badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-mono tracking-widest uppercase text-[#00E5FF] bg-[#00E5FF]/5 border border-[#00E5FF]/15 px-4 py-2 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse shadow-[0_0_8px_#00E5FF]" />
              Available for hire · Bangladesh
            </span>
          </motion.div>

          {/* headline — split-text with stagger */}
          <h1
            className="font-black font-heading leading-none tracking-tight text-5xl md:text-7xl xl:text-8xl mb-4"
            style={{ perspective: 800 }}
          >
            <SplitText
              text="Hafiz"
              className="shimmer-text block"
            />
            <SplitText
              text="Sorkar"
              className="shimmer-text block"
            />
          </h1>

          {/* typewriter subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex items-center gap-3 mb-6 h-10"
          >
            <span className="text-[#94A3B8] font-sans text-lg md:text-2xl font-medium">
              Professional{" "}
              <span
                className="font-bold"
                style={{
                  background: "linear-gradient(90deg,#00E5FF,#38BDF8,#7C3AED)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {typedText}
              </span>
              <span className="type-cursor" />
            </span>
          </motion.div>

          {/* tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="text-[#94A3B8]/80 text-sm md:text-base max-w-lg mb-10 leading-relaxed font-sans"
          >
            Crafting world-class web experiences—from scalable back-end systems
            to immersive 3D front-end interfaces that stop the scroll.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-wrap gap-4 mb-14"
          >
            <MagneticButton
              href="#projects"
              onClick={(e) => scrollTo(e, "projects")}
              className="group flex items-center gap-2 bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-slate-950 font-bold px-7 py-3.5 rounded-2xl shadow-[0_0_30px_rgba(0,229,255,0.25)] hover:shadow-[0_0_50px_rgba(0,229,255,0.4)] text-sm"
            >
              View Projects
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
            </MagneticButton>

            <MagneticButton
              href="#contact"
              onClick={(e) => scrollTo(e, "contact")}
              className="flex items-center gap-2 glass-card px-7 py-3.5 rounded-2xl text-white font-semibold text-sm hover:text-[#00E5FF]"
            >
              Let&apos;s Talk
            </MagneticButton>

            <MagneticButton
              href="#"
              className="flex items-center gap-2 text-[#94A3B8] hover:text-white border border-white/10 hover:border-white/20 px-5 py-3.5 rounded-2xl text-xs font-mono transition-colors duration-300"
            >
              <Download size={13} />
              Resume
            </MagneticButton>
          </motion.div>

          {/* animated stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="grid grid-cols-3 gap-6 border-t border-white/5 pt-8 max-w-sm"
          >
            {[
              { ref: years.ref,    count: years.count,    suffix: "+", label: "Years Exp."    },
              { ref: projects.ref, count: projects.count, suffix: "+", label: "Projects Done" },
              { ref: clients.ref,  count: clients.count,  suffix: "%", label: "Satisfaction"  },
            ].map(({ ref, count, suffix, label }, i) => (
              <div key={i}>
                <span
                  ref={ref as React.RefObject<HTMLDivElement>}
                  className="block text-3xl md:text-4xl font-black font-mono"
                  style={{
                    background: "linear-gradient(135deg,#00E5FF,#7C3AED)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {count}{suffix}
                </span>
                <span className="text-[10px] text-[#94A3B8] uppercase tracking-widest font-sans mt-1 block">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ════ RIGHT COL — 3D Workspace ════ */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.0, ease: [0.23, 1, 0.32, 1] }}
          className="lg:col-span-5 h-[400px] lg:h-[520px] w-full float-slow"
        >
          <HeroWorkspace />
        </motion.div>
      </div>

      {/* ── Floating social sidebar ── */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        className="absolute left-6 bottom-10 z-20 hidden xl:flex flex-col items-center gap-3"
      >
        {socials.map(({ Icon, href, label }, i) => (
          <motion.a
            key={i}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, x: 4 }}
            className="w-9 h-9 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-[#94A3B8] hover:text-[#00E5FF] hover:border-[#00E5FF]/20 hover:bg-[#00E5FF]/5 transition-colors duration-300 shadow-lg"
            aria-label={label}
          >
            <Icon size={15} />
          </motion.a>
        ))}
        <div className="w-px h-16 bg-gradient-to-b from-[#00E5FF]/20 to-transparent mt-2" />
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] tracking-[0.3em] text-[#94A3B8]/50 font-mono uppercase">scroll</span>
        <a
          href="#about"
          onClick={(e) => scrollTo(e, "about")}
          className="w-6 h-10 border border-white/10 rounded-full flex justify-center items-start pt-2 hover:border-[#00E5FF]/30 transition-colors duration-300"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_6px_#00E5FF]"
          />
        </a>
      </motion.div>
    </section>
  );
}
