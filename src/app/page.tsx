"use client"

import { useEffect, useState } from "react"
import Section from "@/components/sections/page"
import Navbar from "@/components/ui/navbar"
import { motion, AnimatePresence } from "framer-motion"
import Loader from "@/components/ui/Loader"

export default function Home() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200) // loader for ~2.2s
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {/* Splash Screen Loader */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 flex flex-col items-center justify-center 
                       bg-gradient-to-br from-violet-500 via-purple-500/70 to-fuchsia-500/80
                       dark:from-neutral-900 dark:via-violet-800/30 dark:to-neutral-800 
                       z-[1000] overflow-hidden"
          >
            {/* Floating Orbs Background */}
            <motion.div
              className="absolute w-40 h-40 rounded-full bg-violet-400/30 blur-3xl"
              animate={{ x: [0, 80, -80, 0], y: [0, -60, 60, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute w-32 h-32 rounded-full bg-fuchsia-400/20 blur-2xl"
              animate={{ x: [0, -70, 70, 0], y: [0, 50, -50, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Logo / Name */}
            <motion.h1
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-5xl sm:text-6xl font-bold text-white drop-shadow-lg relative z-10"
            >
              Sonu Rai ⚡
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="mt-3 text-lg sm:text-xl text-white/80 text-center max-w-md relative z-10"
            >
              Full-Stack Developer | Crafting Seamless Digital Experiences 🚀
            </motion.p>

            {/* Progress Loader Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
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

          <main className="-mt-11 bg-gradient-to-b from-white via-violet-50/20 to-neutral-50/80 
                          dark:from-neutral-900 dark:via-violet-800/20 dark:to-neutral-800">
            <Section />
          </main>

          <footer className="w-full border-t border-violet-200 dark:border-violet-800/20 py-3 px-6 
                             bg-gradient-to-r from-white to-violet-50 
                             dark:from-neutral-800 dark:to-violet-900/40">
            <div className="max-w-6xl mx-auto sm:ml-4 md:ml-12 flex flex-col sm:flex-row 
                            justify-between items-center text-sm text-neutral-600 dark:text-neutral-300">
              <div className="mb-3 sm:mb-0 text-center sm:text-left">
                © {new Date().getFullYear()} Sonu Rai — Full Stack Developer <br className="sm:hidden" />
                Blending functionality with beautiful UI to build seamless digital experiences.
              </div>
            </div>
          </footer>
        </>
      )}
    </>
  )
}
