"use client";

import { motion } from "framer-motion";
import { Briefcase, Award, ShieldCheck, TrendingUp } from "lucide-react";

const Reveal = ({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 36 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

interface SkillRing { name: string; percent: number; color: string; bg: string; }

function SkillRingCard({ skill }: { skill: SkillRing }) {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const dash = circ - (skill.percent / 100) * circ;

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 96 96">
          {/* glow filter */}
          <defs>
            <filter id={`glow-${skill.name.replace(/\s/g,"")}`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          {/* track */}
          <circle cx="48" cy="48" r={r} fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
          {/* animated fill */}
          <motion.circle
            cx="48" cy="48" r={r}
            fill="transparent"
            stroke={skill.color}
            strokeWidth="6"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            whileInView={{ strokeDashoffset: dash }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            strokeLinecap="round"
            filter={`url(#glow-${skill.name.replace(/\s/g,"")})`}
          />
        </svg>
        {/* center label */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-black font-mono" style={{ color: skill.color }}>
            {skill.percent}%
          </span>
        </div>
      </div>
      <span className="text-[10px] font-mono text-[#94A3B8] text-center leading-tight max-w-[80px]">
        {skill.name}
      </span>
    </div>
  );
}

export default function Experience() {
  const experiences = [
    {
      role: "Lead Full Stack Developer",
      company: "Contract / Freelance · Remote",
      period: "2024 – Present",
      details: [
        "Architected enterprise ERP systems handling inventory, HR, and financial modules.",
        "Deployed multi-factor authentication vaults using Web Crypto API.",
        "Optimized Lighthouse scores above 95 across all client applications.",
      ],
    },
    {
      role: "Frontend Engineer",
      company: "Independent Projects",
      period: "2023 – 2024",
      details: [
        "Built headless storefronts with Stripe payment integrations.",
        "Developed biometric facial attendance trackers with real-time dashboards.",
        "Delivered responsive UI systems for local startups.",
      ],
    },
  ];

  const rings: SkillRing[] = [
    { name: "Next.js / React",    percent: 92, color: "#00E5FF", bg: "#00E5FF20" },
    { name: "Node.js / Express",  percent: 84, color: "#7C3AED", bg: "#7C3AED20" },
    { name: "MongoDB / Firebase", percent: 78, color: "#38BDF8", bg: "#38BDF820" },
    { name: "Three.js / WebGL",   percent: 72, color: "#f0abfc", bg: "#f0abfc20" },
  ];

  const certs = [
    { name: "Full Stack Web Engineering",  issuer: "Programming Hub",  year: "2024" },
    { name: "Responsive Web UI Design",    issuer: "Figma Academy",    year: "2023" },
  ];

  const counters = [
    { count: "3+",    label: "Years Exp."       },
    { count: "20+",   label: "Projects Done"    },
    { count: "100%",  label: "Satisfaction"     },
    { count: "200k+", label: "Lines of Code"    },
  ];

  return (
    <section id="experience" className="py-28 px-6 md:px-12 relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#00E5FF]/4 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-[#7C3AED]/4 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <Reveal className="text-center mb-20">
          <p className="text-[11px] font-mono tracking-[0.4em] text-[#00E5FF] uppercase mb-3">/ 04 — Expertise</p>
          <h2 className="text-4xl md:text-6xl font-black font-heading tracking-tight uppercase">
            Experience &{" "}
            <span className="shimmer-text">Skills</span>
          </h2>
          <div className="section-divider max-w-xs mx-auto mt-5" />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* LEFT column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Career timeline */}
            <Reveal>
              <h3 className="text-base font-bold font-heading uppercase tracking-widest text-white flex items-center gap-2 mb-5">
                <Briefcase size={17} className="text-[#00E5FF]" /> Career History
              </h3>
              <div className="space-y-5">
                {experiences.map((exp, i) => (
                  <Reveal key={i} delay={i * 0.1}>
                    <div className="glass-card rounded-3xl p-6 border border-white/6 bg-slate-950/40 relative overflow-hidden group">
                      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#00E5FF] to-[#7C3AED] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-l-3xl" />
                      <div className="flex flex-wrap justify-between items-start gap-3">
                        <div>
                          <h4 className="text-base font-bold font-heading text-white group-hover:text-[#00E5FF] transition-colors duration-300">{exp.role}</h4>
                          <p className="text-[11px] text-[#00E5FF] font-mono mt-0.5">{exp.company}</p>
                        </div>
                        <span className="text-[10px] font-mono text-[#94A3B8] bg-white/5 border border-white/8 px-2.5 py-1 rounded-full">{exp.period}</span>
                      </div>
                      <ul className="mt-4 space-y-2">
                        {exp.details.map((d, di) => (
                          <li key={di} className="flex gap-2 items-start text-xs text-[#94A3B8] font-sans">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] mt-1.5 shrink-0 shadow-[0_0_6px_#00E5FF]" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>

            {/* Certificates */}
            <Reveal delay={0.2}>
              <h3 className="text-base font-bold font-heading uppercase tracking-widest text-white flex items-center gap-2 mb-5">
                <Award size={17} className="text-[#7C3AED]" /> Credentials
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {certs.map((c, i) => (
                  <div key={i} className="glass-card rounded-2xl p-5 border border-white/6 flex gap-4 items-center group hover:border-[#7C3AED]/30 transition-all duration-300">
                    <div className="w-10 h-10 rounded-xl bg-[#7C3AED]/10 border border-[#7C3AED]/20 flex items-center justify-center text-[#7C3AED] group-hover:scale-110 transition-transform duration-300">
                      <ShieldCheck size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white line-clamp-1">{c.name}</h4>
                      <p className="text-[10px] text-[#94A3B8] mt-0.5">{c.issuer}</p>
                      <span className="text-[8px] text-[#7C3AED] font-mono font-bold tracking-widest block mt-1 uppercase">Issued {c.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* RIGHT column */}
          <div className="lg:col-span-5 space-y-8">
            {/* Skill rings */}
            <Reveal delay={0.1}>
              <div className="glass-card rounded-3xl p-6 border border-white/6 bg-slate-950/40">
                <h3 className="text-base font-bold font-heading text-white text-center uppercase tracking-widest mb-7 flex items-center justify-center gap-2">
                  <TrendingUp size={16} className="text-[#00E5FF]" /> Proficiency Index
                </h3>
                <div className="grid grid-cols-2 gap-6 justify-items-center">
                  {rings.map((ring, i) => (
                    <Reveal key={i} delay={i * 0.08}>
                      <SkillRingCard skill={ring} />
                    </Reveal>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Achievement counters */}
            <Reveal delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {counters.map((c, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(0,229,255,0.1)" }}
                    className="glass-card rounded-2xl p-5 border border-white/6 text-center transition-all duration-300"
                  >
                    <h4
                      className="text-2xl md:text-3xl font-black font-mono"
                      style={{
                        background: "linear-gradient(135deg,#00E5FF,#7C3AED)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {c.count}
                    </h4>
                    <p className="text-[9px] text-[#94A3B8] uppercase tracking-widest font-sans mt-1">{c.label}</p>
                  </motion.div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
