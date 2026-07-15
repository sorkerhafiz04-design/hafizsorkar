"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import { Calendar, Award, BookOpen, Star, Target } from "lucide-react";

/* ── reusable scroll-reveal wrapper ── */
const Reveal = ({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 36 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function About() {
  const [activeTab, setActiveTab] = useState<"frontend" | "backend" | "other">("frontend");

  const timeline = [
    { year: "2023", title: "Started Web Development",   description: "Mastered HTML, CSS, JavaScript and built my first production-ready applications.", icon: Calendar },
    { year: "2024", title: "Freelancing Journey",        description: "Served global clients, mastered React and delivered custom web solutions on marketplaces.", icon: Star },
    { year: "2025", title: "Professional Experience",    description: "Led production-scale ERP, biometric attendance systems and headless commerce platforms.", icon: Award },
    { year: "2026", title: "Current Study",              description: "Diploma in Computer Science & Engineering — Rangpur Ideal Institute of Technology.", icon: BookOpen },
    { year: "∞",    title: "Future Goals",               description: "AI-integrated WebGL apps, WebAssembly and impactful open-source contributions.", icon: Target },
  ];

  const skills = {
    frontend: [
      { name: "HTML5 / CSS3",          level: 95 },
      { name: "JavaScript (ES6+)",      level: 90 },
      { name: "TypeScript",             level: 85 },
      { name: "React 19",               level: 90 },
      { name: "Next.js 15 App Router",  level: 88 },
      { name: "Tailwind CSS v4",        level: 95 },
    ],
    backend: [
      { name: "Node.js",   level: 80 },
      { name: "Express",   level: 80 },
      { name: "MongoDB",   level: 75 },
      { name: "Firebase",  level: 85 },
      { name: "REST APIs", level: 90 },
    ],
    other: [
      { name: "Git & GitHub",    level: 90 },
      { name: "Three.js / R3F",  level: 70 },
      { name: "Framer Motion",   level: 80 },
      { name: "GSAP",            level: 75 },
      { name: "Figma / UI/UX",   level: 80 },
    ],
  };

  return (
    <section
      id="about"
      className="py-28 px-6 md:px-12 relative overflow-hidden"
    >
      {/* ambient spots */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#7C3AED]/6 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-[#00E5FF]/5 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <Reveal className="text-center mb-20">
          <p className="text-[11px] font-mono tracking-[0.4em] text-[#00E5FF] uppercase mb-3">
            / 01 — About Me
          </p>
          <h2 className="text-4xl md:text-6xl font-black font-heading tracking-tight uppercase">
            About{" "}
            <span className="shimmer-text">Hafiz</span>
          </h2>
          <div className="section-divider max-w-xs mx-auto mt-5" />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* ── LEFT: Bio + Timeline ── */}
          <div className="lg:col-span-6 space-y-10">
            <Reveal delay={0.1}>
              <div className="glass-card rounded-3xl p-7 md:p-9 relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#00E5FF]/8 blur-2xl pointer-events-none rounded-full" />
                <h3 className="text-xl font-bold font-heading mb-4 text-[#00E5FF] flex items-center gap-2">
                  <span className="w-1.5 h-5 bg-gradient-to-b from-[#00E5FF] to-[#7C3AED] rounded-full inline-block" />
                  Who am I?
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed font-sans">
                  I am a <span className="text-white font-semibold">Professional Full Stack Web Developer</span> from
                  Bangladesh with over <span className="text-[#00E5FF] font-semibold">3 years</span> of hands-on experience
                  building highly interactive, scalable web applications using modern JavaScript technologies.
                </p>
                <p className="text-sm text-[#94A3B8] leading-relaxed font-sans mt-3">
                  Currently pursuing a <span className="text-white font-semibold">Diploma in Computer Science &amp; Engineering</span> at
                  the Rangpur Ideal Institute of Technology. My passion lies in crafting seamless interfaces
                  and rich 3D web experiences that capture attention.
                </p>
              </div>
            </Reveal>

            {/* Timeline */}
            <div className="relative pl-7 border-l border-white/8 space-y-9">
              <Reveal>
                <p className="text-[11px] font-mono tracking-[0.3em] text-[#94A3B8] uppercase mb-6">
                  Career Timeline
                </p>
              </Reveal>
              {timeline.map((node, i) => {
                const Icon = node.icon;
                return (
                  <Reveal key={i} delay={i * 0.08}>
                    <div className="relative group">
                      {/* dot */}
                      <div className="absolute -left-[35px] top-0 w-8 h-8 rounded-full bg-[#050816] border border-white/10 flex items-center justify-center text-[#94A3B8] group-hover:text-[#00E5FF] group-hover:border-[#00E5FF]/40 group-hover:shadow-[0_0_12px_rgba(0,229,255,0.3)] transition-all duration-300">
                        <Icon size={13} />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-bold text-[#00E5FF] bg-[#00E5FF]/5 border border-[#00E5FF]/10 px-2.5 py-0.5 rounded-full">
                          {node.year}
                        </span>
                        <h4 className="text-base font-bold font-heading text-white mt-2 group-hover:text-[#00E5FF] transition-colors duration-300">
                          {node.title}
                        </h4>
                        <p className="text-xs text-[#94A3B8] mt-1 font-sans leading-relaxed">
                          {node.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* ── RIGHT: Skills ── */}
          <div className="lg:col-span-6">
            <Reveal delay={0.15}>
              <div className="glass-card rounded-3xl p-7 md:p-9 relative overflow-hidden">
                <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-[#7C3AED]/8 blur-2xl pointer-events-none rounded-full" />

                <h3 className="text-xl font-bold font-heading mb-7 text-white text-center uppercase tracking-wider">
                  Technical Arsenal
                </h3>

                {/* Tab selector */}
                <div className="flex border-b border-white/8 mb-8 justify-center gap-1">
                  {(["frontend", "backend", "other"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={cn(
                        "relative px-5 py-2 text-[11px] font-mono tracking-widest uppercase transition-colors duration-300 cursor-pointer rounded-t-lg",
                        activeTab === tab ? "text-[#00E5FF]" : "text-[#94A3B8] hover:text-white"
                      )}
                    >
                      {tab}
                      {activeTab === tab && (
                        <motion.div
                          layoutId="skill-tab-line"
                          className="absolute bottom-0 left-0 right-0 h-[2px] rounded-t-full"
                          style={{ background: "linear-gradient(90deg,#00E5FF,#7C3AED)" }}
                          transition={{ type: "spring", stiffness: 350, damping: 30 }}
                        />
                      )}
                    </button>
                  ))}
                </div>

                {/* Skill progress bars */}
                <div className="space-y-5">
                  {skills[activeTab].map((skill, i) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06, duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                    >
                      <div className="flex justify-between text-xs font-mono mb-1.5">
                        <span className="text-white font-medium">{skill.name}</span>
                        <span className="text-[#00E5FF]">{skill.level}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.1, ease: "easeOut", delay: i * 0.06 }}
                          className="h-full rounded-full relative overflow-hidden"
                          style={{ background: "linear-gradient(90deg,#00E5FF,#7C3AED)" }}
                        >
                          {/* shimmer sweep on bar */}
                          <motion.div
                            animate={{ x: ["-100%", "200%"] }}
                            transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2, ease: "linear" }}
                            className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
