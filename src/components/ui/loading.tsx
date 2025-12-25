import React from 'react'
import { motion} from "framer-motion"
import Loader from './Loader'


export default function Loading(){
    return (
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
              className="text-3xl sm:text-4xl md:text-6xl font-bold text-violet-700 dark:text-white drop-shadow-lg relative z-10"
            >
              Sonu Rai ⚡
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="mt-3 text-md sm:text-xl text-neutral-700 dark:text-neutral-200 text-center max-w-md relative z-10"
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
    )
}


