"use client";

import dynamic from "next/dynamic";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import CommandPalette from "@/components/CommandPalette";
import MusicToggle from "@/components/MusicToggle";

// Dynamically import the background 3D canvas (contains WebGL contexts which fail under Next.js SSR)
const Scene3D = dynamic(() => import("@/components/3d/Scene3D"), {
  ssr: false,
});

export default function Home() {
  return (
    <>
      {/* 3D background space canvas */}
      <Scene3D />

      {/* Page Preloader splash */}
      <LoadingScreen />

      {/* Sticky transparent glass navigation header */}
      <Navbar />

      {/* Main Layout containing portfolio sections */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>

      {/* Footnote details */}
      <Footer />

      {/* Command terminal console overlay (Ctrl+K) */}
      <CommandPalette />

      {/* Real-time synthesized web audio drone button */}
      <MusicToggle />
    </>
  );
}
