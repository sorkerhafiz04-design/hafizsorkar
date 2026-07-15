"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Loader2, Mail, MapPin, Clock } from "lucide-react";
import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";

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

/* ── Animated focus input ── */
function InputField({
  label,
  name,
  type = "text",
  value,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [focused, setFocused] = useState(false);
  const up = focused || value.length > 0;

  return (
    <div className="relative">
      <label
        className={`absolute left-4 transition-all duration-300 pointer-events-none z-10 font-mono ${
          up ? "text-[9px] top-2 text-[#00E5FF] tracking-widest uppercase" : "text-sm top-3.5 text-[#94A3B8]/70"
        }`}
      >
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-2xl px-4 pb-3 pt-7 text-sm text-white font-sans bg-white/4 border transition-all duration-300 outline-none focus:outline-none ${
          focused
            ? "border-[#00E5FF]/50 shadow-[0_0_20px_rgba(0,229,255,0.15)] bg-white/5"
            : "border-white/8 hover:border-white/14"
        }`}
      />
    </div>
  );
}

/* ── Textarea with same treatment ── */
function TextareaField({
  label,
  name,
  value,
  onChange,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [focused, setFocused] = useState(false);
  const up = focused || value.length > 0;

  return (
    <div className="relative">
      <label
        className={`absolute left-4 transition-all duration-300 pointer-events-none z-10 font-mono ${
          up ? "text-[9px] top-2 text-[#00E5FF] tracking-widest uppercase" : "text-sm top-3.5 text-[#94A3B8]/70"
        }`}
      >
        {label}
      </label>
      <textarea
        name={name}
        value={value}
        rows={5}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-2xl px-4 pb-3 pt-7 text-sm text-white font-sans bg-white/4 border transition-all duration-300 outline-none focus:outline-none resize-none ${
          focused
            ? "border-[#00E5FF]/50 shadow-[0_0_20px_rgba(0,229,255,0.15)] bg-white/5"
            : "border-white/8 hover:border-white/14"
        }`}
      />
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const set = (k: string) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 1800));
    setStatus("success");
    setTimeout(() => {
      setStatus("idle");
      setForm({ name: "", email: "", subject: "", message: "" });
    }, 4000);
  };

  const info = [
    { Icon: Mail,    value: "hafizsorkar@gmail.com",  label: "Email"    },
    { Icon: MapPin,  value: "Rangpur, Bangladesh",     label: "Location" },
    { Icon: Clock,   value: "BST (UTC+6)",             label: "Timezone" },
  ];

  const socials = [
    { Icon: FaGithub,   href: "https://github.com",   label: "GitHub"   },
    { Icon: FaLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { Icon: FaFacebook, href: "https://facebook.com", label: "Facebook" },
  ];

  return (
    <section id="contact" className="py-28 px-6 md:px-12 relative overflow-hidden">
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-[#00E5FF]/4 blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-1/3 w-[500px] h-[500px] bg-[#7C3AED]/4 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Reveal className="text-center mb-20">
          <p className="text-[11px] font-mono tracking-[0.4em] text-[#00E5FF] uppercase mb-3">/ 05 — Contact</p>
          <h2 className="text-4xl md:text-6xl font-black font-heading tracking-tight uppercase">
            Let&apos;s <span className="shimmer-text">Connect</span>
          </h2>
          <p className="text-[#94A3B8] text-sm max-w-lg mx-auto mt-5 font-sans leading-relaxed">
            Have a project in mind or just want to say hello? Drop me a message — I typically reply within 24 hours.
          </p>
          <div className="section-divider max-w-xs mx-auto mt-5" />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* LEFT — info pane */}
          <Reveal delay={0.1} className="lg:col-span-5 space-y-8">
            <div className="glass-card rounded-3xl p-7 border border-white/6 space-y-6">
              {info.map(({ Icon, value, label }, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#00E5FF]/10 to-[#7C3AED]/10 border border-white/8 flex items-center justify-center text-[#00E5FF] group-hover:scale-110 group-hover:border-[#00E5FF]/30 group-hover:shadow-[0_0_12px_rgba(0,229,255,0.2)] transition-all duration-300">
                    <Icon size={17} />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-[#94A3B8]/60 uppercase tracking-widest block">{label}</span>
                    <span className="text-sm text-white font-sans">{value}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Social pills */}
            <div>
              <p className="text-[9px] font-mono uppercase tracking-widest text-[#94A3B8]/60 mb-4">Connect online</p>
              <div className="flex gap-3 flex-wrap">
                {socials.map(({ Icon, href, label }, i) => (
                  <motion.a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.08, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 glass-card px-4 py-2.5 rounded-2xl border border-white/7 hover:border-[#00E5FF]/25 hover:text-[#00E5FF] text-[#94A3B8] text-xs font-sans transition-all duration-300"
                  >
                    <Icon size={14} />
                    {label}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability badge */}
            <div className="glass-card rounded-2xl p-5 border border-green-400/15 bg-green-400/5">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80] animate-pulse" />
                <div>
                  <p className="text-xs font-bold text-green-400">Available for Projects</p>
                  <p className="text-[10px] text-[#94A3B8] mt-0.5 font-sans">Open to freelance & full-time remote opportunities</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* RIGHT — Form */}
          <Reveal delay={0.15} className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-8 border border-white/6 bg-slate-950/40 space-y-5 relative overflow-hidden">
              <div className="absolute -top-16 -right-16 w-40 h-40 bg-[#00E5FF]/5 blur-2xl pointer-events-none rounded-full" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <InputField label="Full Name" name="name"    value={form.name}    onChange={set("name")}    />
                <InputField label="Email"     name="email"   value={form.email}   onChange={set("email")}   type="email" />
              </div>
              <InputField    label="Subject"  name="subject" value={form.subject} onChange={set("subject")} />
              <TextareaField label="Message"  name="message" value={form.message} onChange={set("message")} />

              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -12 }}
                    className="flex items-center gap-3 justify-center py-4 rounded-2xl bg-green-400/10 border border-green-400/25 text-green-400 text-sm font-medium"
                  >
                    <CheckCircle2 size={18} />
                    Message sent! I&apos;ll get back to you soon.
                  </motion.div>
                ) : (
                  <motion.button
                    key="submit"
                    type="submit"
                    disabled={status === "loading"}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(0,229,255,0.3)" }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-slate-950 font-bold text-sm transition-all duration-300 disabled:opacity-60 shadow-lg cursor-pointer"
                  >
                    {status === "loading" ? (
                      <><Loader2 size={16} className="animate-spin" /> Sending…</>
                    ) : (
                      <><Send size={16} /> Send Message</>
                    )}
                  </motion.button>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
