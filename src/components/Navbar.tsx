"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/utils/cn";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled]     = useState(false);
  const [isVisible, setIsVisible]        = useState(true);
  const [lastScrollY, setLastScrollY]    = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 400, damping: 40 });

  const navItems = [
    { id: "home",       label: "Home"       },
    { id: "about",      label: "About"      },
    { id: "projects",   label: "Projects"   },
    { id: "experience", label: "Experience" },
    { id: "contact",    label: "Contact"    },
  ];

  /* ---------- SCROLL BEHAVIOUR ---------- */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 20);
      setIsVisible(y <= lastScrollY || y <= 80);
      setLastScrollY(y);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [lastScrollY]);

  /* ---------- ACTIVE SECTION DETECTION ---------- */
  useEffect(() => {
    const observers = navItems.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      obs.observe(el);
      return { el, obs };
    });
    return () => observers.forEach((o) => o && o.obs.unobserve(o.el));
  }, []);

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    (window as any).lenisInstance
      ? (window as any).lenisInstance.scrollTo(el)
      : el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* ── Scroll-progress bar ── */}
      <motion.div
        className="scroll-progress-bar"
        style={{ scaleX, width: "100%" }}
      />

      {/* ── Main Nav ── */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: isVisible ? 0 : -80, opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.38, ease: [0.23, 1, 0.32, 1] }}
        className={cn(
          "fixed top-0 inset-x-0 z-[100] px-6 md:px-12 transition-[padding,background] duration-300",
          isScrolled ? "glass-nav py-3" : "py-5 bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#home"
            onClick={(e) => handleNavClick(e, "home")}
            className="text-xl md:text-2xl font-black font-heading tracking-widest select-none"
            whileHover={{ scale: 1.04 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            <span className="shimmer-text">HAFIZ SORKAR</span>
          </motion.a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => handleNavClick(e, id)}
                className={cn(
                  "relative text-sm font-sans tracking-wide py-1.5 transition-colors duration-300",
                  activeSection === id
                    ? "text-[#00E5FF]"
                    : "text-[#94A3B8] hover:text-white"
                )}
              >
                {label}
                {activeSection === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full"
                    style={{
                      background: "linear-gradient(90deg,#00E5FF,#7C3AED)",
                      boxShadow: "0 0 8px rgba(0,229,255,0.6)",
                    }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* CTA button (desktop) */}
          <motion.a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="hidden md:flex magnetic-btn items-center gap-2 bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl shadow-lg"
            whileHover={{ scale: 1.06, boxShadow: "0 0 24px rgba(0,229,255,0.4)" }}
            whileTap={{ scale: 0.96 }}
          >
            Hire Me
          </motion.a>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#94A3B8] hover:text-[#00E5FF] transition duration-300 cursor-pointer"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-x-0 top-[58px] z-[99] md:hidden glass-nav border-b border-white/10 p-6 flex flex-col gap-5 text-center shadow-2xl"
          >
            {navItems.map(({ id, label }, i) => (
              <motion.a
                key={id}
                href={`#${id}`}
                onClick={(e) => handleNavClick(e, id)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, ease: [0.23, 1, 0.32, 1] }}
                className={cn(
                  "text-lg font-heading py-2 border-b border-white/5 last:border-0 block",
                  activeSection === id
                    ? "text-[#00E5FF] font-semibold"
                    : "text-[#94A3B8] hover:text-white"
                )}
              >
                {label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
