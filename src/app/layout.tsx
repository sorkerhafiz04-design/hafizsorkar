import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import CustomCursor from "@/components/CustomCursor";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hafiz Sorkar | Premium 3D Animated Portfolio | Full Stack Web Developer",
  description: "Explore the premium portfolio of Hafiz Sorkar, an award-winning Full Stack Web Developer from Bangladesh. Specializing in Next.js, Three.js, React, and GSAP experiences.",
  keywords: [
    "Hafiz Sorkar",
    "Full Stack Developer",
    "Bangladesh Web Developer",
    "Next.js Developer",
    "Three.js Portfolio",
    "3D Web Developer",
    "React Developer",
    "Awwwards Portfolio"
  ],
  authors: [{ name: "Hafiz Sorkar" }],
  creator: "Hafiz Sorkar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hafizsorkar.dev",
    title: "Hafiz Sorkar | Premium 3D Animated Portfolio",
    description: "Immersive 3D portfolio experience of Hafiz Sorkar, Full Stack Web Developer.",
    siteName: "Hafiz Sorkar Portfolio"
  },
  twitter: {
    card: "summary_large_image",
    title: "Hafiz Sorkar | Premium 3D Portfolio",
    description: "Immersive 3D portfolio experience of Hafiz Sorkar, Full Stack Web Developer."
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#050816] text-white font-sans selection:bg-[#00E5FF]/30 selection:text-white overflow-x-hidden">
        {/* Aurora background blobs */}
        <div className="aurora-blob-1" />
        <div className="aurora-blob-2" />
        {/* Cinematic scan line sweep */}
        <div className="scan-line" />
        {/* Film grain noise overlay */}
        <div className="noise-overlay" />

        {/* Smooth Scrolling Wrapper */}
        <LenisProvider>
          {/* Custom cursor overlay */}
          <CustomCursor />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
