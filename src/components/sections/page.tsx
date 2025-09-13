"use client";

import Project from "./Project/Project";
import HeroSection from "./HeroSection/hero";
import Skills from "./Skills/page";
import Contact from "./Contact/page";
import { motion } from "framer-motion";

export default function Section() {
  return (
    <section className="relative max-w-full">
      {/* HeroSection with its own background */}
      <div className="mt-11">
        <HeroSection />
      </div>

      {/* Animated background only for the sections below HeroSection */}
      <div className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(139,92,246,0.15),transparent)] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(139,92,246,0.3),transparent)]" />

        <div className="absolute inset-0 z-0">
          {/* Floating blobs */}
          <motion.div
            animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/3 w-40 h-40 bg-violet-400/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ y: [0, 25, 0], rotate: [0, 180, 360] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-32 right-16 w-32 h-32 border-2 border-purple-300/30 dark:border-purple-600/30 rounded-lg rotate-45"
          />
          <motion.div
            animate={{ y: [0, -15, 0], rotate: [0, 15, -15] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-16 right-1/4 w-16 h-16 bg-purple-400/20 rounded-full blur-xl"
          />
          <motion.div
            animate={{ y: [0, 10, 0], rotate: [0, -15, 15] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-20 left-1/4 w-20 h-20 bg-violet-400/20 rounded-full blur-2xl"
          />

          {/* Radial gradient overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(139,92,246,0.1),transparent)] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(139,92,246,0.3),transparent)]" />
        </div>

        {/* Content below HeroSection */}
        <div className="relative z-20">
          <Skills />
          <Project />
          <div id="contact" className="pt-20">
            <Contact />
          </div>
        </div>
      </div>
    </section>
  );
}
