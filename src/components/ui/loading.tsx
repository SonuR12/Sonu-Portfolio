"use client"
import React, { useEffect, useState } from 'react'
import { motion } from "framer-motion"
import Loader from './Loader'

export default function Loading() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem("theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    setIsDark(stored ? stored === "dark" : prefersDark)
  }, [])

  return (
    <motion.div
      key="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 flex flex-col items-center justify-center z-[1000] overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: isDark
            ? "#0a0a0a"
            : "#ffffff"
        }}
      />

      {/* Subtle radial glow center */}
      <div
        className="absolute inset-0"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(103,72,255,0.12) 0%, transparent 70%)"
            : "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(103,72,255,0.07) 0%, transparent 70%)"
        }}
      />

      {/* Orb top-left */}
      <motion.div
        className="absolute w-96 h-96 rounded-full blur-3xl will-change-transform"
        style={{
          background: isDark ? "rgba(103,72,255,0.15)" : "rgba(103,72,255,0.08)",
          top: "-15%", left: "-10%"
        }}
        animate={{ x: [0, 30, -30, 0], y: [0, -20, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Orb bottom-right */}
      <motion.div
        className="absolute w-80 h-80 rounded-full blur-3xl will-change-transform"
        style={{
          background: isDark ? "rgba(192,38,211,0.12)" : "rgba(147,51,234,0.07)",
          bottom: "-10%", right: "-8%"
        }}
        animate={{ x: [0, -25, 25, 0], y: [0, 20, -20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-3">

        {/* Name */}
        <motion.h1
          initial={{ scale: 0.85, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight"
        >
          <span className="bg-gradient-to-r from-[#6748ff] via-purple-500 to-[#6748ff] dark:from-[#6748ff] dark:via-purple-400 dark:to-fuchsia-400 text-transparent bg-clip-text">
            Sonu Rai
          </span>
          {" "}
          <span style={{ color: isDark ? "#ffffff" : "#1a1a1a" }}>⚡</span>
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-32 h-px"
          style={{
            background: isDark
              ? "linear-gradient(90deg, transparent, rgba(139,92,246,0.6), transparent)"
              : "linear-gradient(90deg, transparent, rgba(103,72,255,0.3), transparent)"
          }}
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-sm sm:text-base text-center max-w-xs font-medium tracking-wide"
          style={{ color: isDark ? "#a1a1aa" : "#52525b" }}
        >
          Full-Stack Developer · Crafting Seamless Digital Experiences 🚀
        </motion.p>

        {/* Loader Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="mt-4"
        >
          <Loader isDark={isDark} />
        </motion.div>

      </div>
    </motion.div>
  )
}
