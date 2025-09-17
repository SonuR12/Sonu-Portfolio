"use client"

import { useEffect, useState, useMemo } from "react"
import Section from "@/components/sections/page"
import Navbar from "@/components/ui/navbar"
import { motion, AnimatePresence } from "framer-motion"
import Loader from "@/components/ui/Loader"

export default function Home() {
  const [loading, setLoading] = useState(true)
  const currentYear = useMemo(() => new Date().getFullYear(), [])

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {/* Animated Background Objects */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-96 h-96 rounded-full bg-blue-300/20 blur-3xl will-change-transform"
          animate={{
            x: [0, 100, -100, 0],
            y: [0, -100, 100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute right-0 w-80 h-80 rounded-full bg-purple-400/20 blur-3xl will-change-transform"
          animate={{
            x: [0, -80, 80, 0],
            y: [0, 100, -100, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute bottom-0 left-1/2 w-72 h-72 rounded-full bg-pink-300/20 blur-3xl will-change-transform"
          animate={{
            x: [0, 120, -120, 0],
            y: [0, -80, 80, 0],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Splash Screen Loader */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 flex flex-col items-center justify-center 
                       z-[1000] overflow-hidden"
          >
            {/* Background Gradient Light / Dark */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-200 via-fuchsia-100 to-pink-200 dark:from-neutral-900 dark:via-violet-800/30 dark:to-neutral-800" />

            {/* --- Floating Objects for Light Mode --- */}
            <motion.div
              className="absolute w-28 h-28 rounded-full bg-violet-400/40 blur-xl will-change-transform dark:hidden"
              animate={{ x: [0, 50, -50, 0], y: [0, -30, 30, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute w-20 h-20 rounded-full bg-pink-400/30 blur-lg will-change-transform dark:hidden"
              animate={{ x: [0, -40, 40, 0], y: [0, 25, -25, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* --- Floating Objects for Dark Mode --- */}
            <motion.div
              className="absolute w-28 h-28 rounded-full bg-violet-500/25 blur-xl will-change-transform hidden dark:block"
              animate={{ x: [0, 50, -50, 0], y: [0, -30, 30, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute w-20 h-20 rounded-full bg-fuchsia-500/20 blur-lg will-change-transform hidden dark:block"
              animate={{ x: [0, -40, 40, 0], y: [0, 25, -25, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Logo / Name */}
            <motion.h1
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-5xl sm:text-6xl font-bold text-violet-700 dark:text-white drop-shadow-lg relative z-10"
            >
              Sonu Rai ⚡
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="mt-3 text-lg sm:text-xl text-neutral-700 dark:text-neutral-200 text-center max-w-md relative z-10"
            >
              Full-Stack Developer | Crafting Seamless Digital Experiences 🚀
            </motion.p>

            {/* Progress Loader Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8"
            >
              <Loader />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Website */}
      {!loading && (
        <>
          <header className="flex justify-end sm:justify-center sticky top-2 z-[999]">
            <Navbar />
          </header>

          {/* --- Main Background with Animated Objects --- */}
          <main className="relative -mt-11 overflow-hidden bg-gradient-to-b 
                          from-white via-violet-50/20 to-neutral-50/80 
                          dark:from-neutral-950 dark:via-violet-950/20 dark:to-neutral-900/50">

            {/* Animated Blurred Orbs for Light Mode */}
            <motion.div
              className="absolute top-20 left-10 w-72 h-72 rounded-full bg-pink-300/30 blur-3xl dark:hidden will-change-transform"
              animate={{ x: [0, 40, -40, 0], y: [0, 30, -30, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-violet-400/20 blur-3xl dark:hidden will-change-transform"
              animate={{ x: [0, -50, 50, 0], y: [0, -25, 25, 0] }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            />

            {/* Animated Blurred Orbs for Dark Mode */}
            <motion.div
              className="absolute top-24 left-16 w-72 h-72 rounded-full bg-violet-700/20 blur-3xl hidden dark:block will-change-transform"
              animate={{ x: [0, 35, -35, 0], y: [0, -25, 25, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute bottom-24 right-20 w-80 h-80 rounded-full bg-fuchsia-600/20 blur-3xl hidden dark:block will-change-transform"
              animate={{ x: [0, -40, 40, 0], y: [0, 20, -20, 0] }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            />

            <Section />
          </main>

          <footer className="w-full border-t border-violet-200 dark:border-violet-800/20 pt-3 sm:py-3 px-6 
                             bg-gradient-to-r from-white to-violet-50 
                             dark:from-neutral-800 dark:to-violet-900/40">
            <div className="max-w-6xl mx-auto sm:ml-4 md:ml-12 flex flex-col sm:flex-row 
                            justify-between items-center text-sm text-neutral-600 dark:text-neutral-300">
              <div className="mb-3 sm:mb-0 text-center sm:text-left">
                © {currentYear} Sonu Rai — Full Stack Developer <br className="sm:hidden" />
                Blending functionality with beautiful UI to build seamless digital experiences.
              </div>
            </div>
          </footer>
        </>
      )}
    </>
  )
}
