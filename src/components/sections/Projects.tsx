"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { ExternalLink, CheckCircle } from "lucide-react";
import { FaGithub } from "react-icons/fa";

interface Project {
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  tech: string[];
  demoUrl: string;
  githubUrl: string;
  number: string;
  accent: string;
  uiMockup: React.ReactNode;
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-160, 160], [ 12, -12]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-160, 160], [-12,  12]), { stiffness: 300, damping: 30 });
  const glowX   = useTransform(mouseX, [-160, 160], [0, 100]);
  const glowY   = useTransform(mouseY, [-160, 160], [0, 100]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width  / 2);
    mouseY.set(e.clientY - rect.top  - rect.height / 2);
  };
  const onLeave = () => { mouseX.set(0); mouseY.set(0); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.23, 1, 0.32, 1] }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative glass-card rounded-3xl border border-white/6 bg-slate-950/45 p-7 md:p-8 flex flex-col h-full cursor-pointer overflow-hidden"
      >
        {/* ── Dynamic mouse-following glow ── */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(0,229,255,0.08) 0%, transparent 65%)`,
          }}
        />

        {/* ── Corner accent ── */}
        <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden">
          <div
            className="absolute top-0 right-0 w-32 h-32 opacity-20"
            style={{
              background: `conic-gradient(from 225deg, ${project.accent}, transparent 40%)`,
            }}
          />
        </div>

        {/* ── Project number ── */}
        <span className="absolute top-6 right-7 text-[10px] font-mono text-white/20 group-hover:text-[#00E5FF]/40 transition-colors duration-300">
          {project.number}
        </span>

        {/* ── Header ── */}
        <div className="mb-5">
          <span
            className="text-[9px] font-mono tracking-[0.3em] uppercase px-2.5 py-1 rounded-full border"
            style={{ color: project.accent, borderColor: `${project.accent}25`, background: `${project.accent}08` }}
          >
            Featured Project
          </span>
          <h3 className="text-xl md:text-2xl font-bold font-heading text-white mt-3 group-hover:text-[#00E5FF] transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-[11px] text-[#94A3B8] font-mono mt-0.5">{project.subtitle}</p>
        </div>

        {/* ── UI Mockup panel ── */}
        <div className="my-4 aspect-video w-full rounded-2xl overflow-hidden bg-slate-950/80 border border-white/5 relative flex items-center justify-center p-3 select-none">
          {project.uiMockup}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
        </div>

        <p className="text-xs md:text-sm text-[#94A3B8] mb-5 leading-relaxed font-sans">
          {project.description}
        </p>

        {/* ── Features ── */}
        <div className="grid grid-cols-2 gap-1.5 mb-5">
          {project.features.map((f, i) => (
            <div key={i} className="flex items-center gap-1.5 text-xs text-[#94A3B8] font-sans">
              <CheckCircle size={11} style={{ color: project.accent, flexShrink: 0 }} />
              <span className="truncate">{f}</span>
            </div>
          ))}
        </div>

        {/* ── Tech badges ── */}
        <div className="flex flex-wrap gap-1.5 mb-7">
          {project.tech.map((t, i) => (
            <span key={i} className="text-[10px] font-mono text-[#94A3B8] bg-white/5 border border-white/5 px-2 py-0.5 rounded-md">
              {t}
            </span>
          ))}
        </div>

        {/* ── CTA Footer ── */}
        <div className="flex items-center gap-3 pt-4 border-t border-white/6 mt-auto">
          <motion.a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="flex-1 text-slate-950 font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 text-xs transition duration-300 pointer-events-auto shadow-lg"
            style={{ background: `linear-gradient(135deg, ${project.accent}, #7C3AED)` }}
          >
            Live Demo <ExternalLink size={11} />
          </motion.a>

          <motion.a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/8 hover:border-[#00E5FF]/25 hover:text-[#00E5FF] flex items-center justify-center transition-all duration-300 pointer-events-auto"
          >
            <FaGithub size={16} />
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const projects: Project[] = [
    {
      number: "01", accent: "#00E5FF",
      title: "Anchor Fashion ERP",
      subtitle: "Enterprise Resource Planning System",
      description: "Full-scale management platform automating resource planning, inventory, HR, and operations for modern clothing manufacturers.",
      features: ["Inventory Control", "Sales Module", "Purchase Orders", "HR & Payroll", "Analytics Reports"],
      tech: ["Next.js", "Node.js", "MongoDB", "Express", "REST API"],
      demoUrl: "https://github.com", githubUrl: "https://github.com",
      uiMockup: (
        <div className="w-full h-full flex flex-col font-mono text-[9px] text-[#00E5FF] gap-2 overflow-hidden">
          <div className="flex justify-between border-b border-white/10 pb-1.5">
            <span className="text-white">[ERP CORE — ONLINE]</span>
            <span className="text-green-400">● 200 OK</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[["INVENTORY","94%"],["SALES Q4","$142K"],["PURCHASE","$89K"],["STAFF","48 ACTIVE"]].map(([k,v])=>(
              <div key={k} className="bg-white/5 border border-white/5 rounded p-1.5">
                <span className="block text-[7px] text-white/30">{k}</span>
                <span className="text-[11px] font-bold text-white">{v}</span>
              </div>
            ))}
          </div>
          <div className="w-full bg-white/5 h-1 rounded overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#00E5FF] to-[#7C3AED]" style={{width:"94%"}} />
          </div>
        </div>
      ),
    },
    {
      number: "02", accent: "#a78bfa",
      title: "Attendance Management",
      subtitle: "Biometric & Face-Recognition Attendance",
      description: "Real-time biometric check-in system with face recognition, automated shift logs, and HR analytics dashboards.",
      features: ["Face Recognition", "Shift Tracking", "Analytics Dashboard", "Alert System"],
      tech: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
      demoUrl: "https://github.com", githubUrl: "https://github.com",
      uiMockup: (
        <div className="w-full h-full flex items-center justify-center font-mono relative overflow-hidden">
          <div className="w-28 h-28 border border-[#a78bfa]/50 rounded-xl relative flex flex-col items-center justify-center bg-[#a78bfa]/5 animate-pulse">
            <div className="absolute top-2 left-2  w-3 h-3 border-t-2 border-l-2 border-[#a78bfa]" />
            <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#a78bfa]" />
            <div className="absolute bottom-2 left-2  w-3 h-3 border-b-2 border-l-2 border-[#a78bfa]" />
            <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#a78bfa]" />
            <div className="w-full h-0.5 bg-[#a78bfa] absolute top-1/2 shadow-[0_0_8px_#a78bfa]" />
            <span className="text-[8px] text-[#a78bfa] mt-1">SCANNING FACE</span>
          </div>
          <div className="absolute bottom-2 right-3 text-[7px] text-green-400 font-mono">✓ MATCH 99.4%</div>
        </div>
      ),
    },
    {
      number: "03", accent: "#38BDF8",
      title: "Anchor Fashion Shop",
      subtitle: "Headless Ecommerce Platform",
      description: "Lightning-fast headless storefront with dynamic product management, smooth checkout flows, and Stripe payment integration.",
      features: ["Product Management", "Cart & Checkout", "Stripe Payments", "Order Tracking"],
      tech: ["Next.js", "Stripe API", "Tailwind CSS", "MongoDB", "Node.js"],
      demoUrl: "https://github.com", githubUrl: "https://github.com",
      uiMockup: (
        <div className="w-full h-full flex flex-col justify-between font-mono text-[9px]">
          <div className="flex justify-between items-center bg-white/5 p-1.5 rounded">
            <span className="text-white">[FASHION SHOP]</span>
            <span className="text-[#38BDF8] font-bold">🛒 3 items</span>
          </div>
          <div className="flex gap-2 items-center mt-2">
            <div className="w-10 h-10 bg-gradient-to-tr from-[#38BDF8]/20 to-[#7C3AED]/20 border border-white/10 rounded-lg flex items-center justify-center text-lg">👕</div>
            <div className="flex-1">
              <span className="block text-[8px] text-white font-bold">Premium Cyber Jacket</span>
              <span className="text-[#38BDF8]">$129.99</span>
            </div>
          </div>
          <div className="flex justify-between pt-2 border-t border-white/10 text-white/50">
            <span>Total</span>
            <span className="text-white font-bold">$249.97</span>
          </div>
        </div>
      ),
    },
    {
      number: "04", accent: "#f0abfc",
      title: "2FA Online",
      subtitle: "Two-Factor Authentication Platform",
      description: "Cybersecurity vault generating secure OTP tokens, QR codes, and multi-factor authentication flows for identity protection.",
      features: ["TOTP / OTP Codes", "QR Code Setup", "Secure Sessions", "Vault Storage"],
      tech: ["Next.js", "Firebase", "Web Crypto API", "Node.js"],
      demoUrl: "https://github.com", githubUrl: "https://github.com",
      uiMockup: (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 font-mono">
          <span className="text-[8px] text-[#94A3B8] tracking-widest">AUTHENTICATOR OTP</span>
          <div
            className="text-3xl font-black tracking-widest px-5 py-2 rounded-xl border border-[#f0abfc]/20 animate-pulse"
            style={{ color: "#f0abfc", textShadow: "0 0 20px #f0abfc80" }}
          >
            586 204
          </div>
          <div className="flex items-center gap-1.5 text-[8px] text-[#f0abfc]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f0abfc] animate-ping" />
            EXPIRES IN 12 SEC
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="projects" className="py-28 px-6 md:px-12 relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-[#7C3AED]/4 blur-[160px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-20"
        >
          <p className="text-[11px] font-mono tracking-[0.4em] text-[#00E5FF] uppercase mb-3">/ 03 — Work</p>
          <h2 className="text-4xl md:text-6xl font-black font-heading tracking-tight uppercase">
            Featured{" "}
            <span className="shimmer-text">Projects</span>
          </h2>
          <div className="section-divider max-w-xs mx-auto mt-5" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
