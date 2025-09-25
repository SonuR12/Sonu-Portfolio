"use client"

import { useEffect, useState } from "react"
import Section from "@/components/sections/page"
import Navbar from "@/components/ui/navbar"
import { motion, AnimatePresence } from "framer-motion"
import Footer from "@/components/ui/footer"
import Loading from "@/components/ui/loading"

export default function Home() {
  const [loading, setLoading] = useState(true)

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
          <Loading />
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

        <Footer />
        </>
      )}
    </>
  )
}
