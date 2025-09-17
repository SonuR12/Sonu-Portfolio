"use client"
import type React from "react"
import { useEffect, useRef, useState } from "react"
import { motion, useTransform, useScroll, useSpring } from "motion/react"
import { cn } from "@/lib/utils"

export const TracingBeam = ({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) => {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const contentRef = useRef<HTMLDivElement>(null)
  const [beamHeight, setBeamHeight] = useState(0)
  const [currentSection, setCurrentSection] = useState("home")
  const [sectionProgress, setSectionProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const updateBeamHeight = () => {
      setBeamHeight(window.innerHeight * 0.8)
    }

    updateBeamHeight()
    window.addEventListener("resize", updateBeamHeight)
    return () => window.removeEventListener("resize", updateBeamHeight)
  }, [])

  useEffect(() => {
    const sections = ["home", "about", "skills", "project", "contact"]
    let ticking = false

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollTop = window.scrollY
          const windowHeight = window.innerHeight

          setIsVisible(scrollTop > 100)

          sections.forEach((sectionId, index) => {
            const element = document.getElementById(sectionId)
            if (!element) return

            const rect = element.getBoundingClientRect()
            const elementTop = scrollTop + rect.top
            const elementHeight = rect.height

            if (
              scrollTop >= elementTop - windowHeight * 0.3 &&
              scrollTop < elementTop + elementHeight - windowHeight * 0.3
            ) {
              setCurrentSection(sectionId)

              const sectionScrollProgress = Math.max(
                0,
                Math.min(1, (scrollTop - elementTop + windowHeight * 0.3) / elementHeight),
              )
              setSectionProgress((index + sectionScrollProgress) / sections.length)
            }
          })
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const y1 = useSpring(useTransform(scrollYProgress, [0, 0.8], [50, beamHeight * 0.9]), {
    stiffness: 500,
    damping: 90,
  })
  const y2 = useSpring(useTransform(scrollYProgress, [0, 1], [50, beamHeight * 0.85]), {
    stiffness: 500,
    damping: 90,
  })

  const textY = useSpring(useTransform(scrollYProgress, [0, 1], [0, beamHeight * 0.75]), {
    stiffness: 400,
    damping: 40,
  })

  const sectionNames = {
    home: "Home",
    about: "About",
    skills: "Skills",
    project: "Projects",
    contact: "Contact",
  }

  return (
    <motion.div ref={ref} className={cn("relative h-full w-full", className)}>
      <motion.div
        className="fixed top-1/2 left-4 md:left-6 -translate-y-1/2 z-40 hidden lg:block"
        initial={{ opacity: 0, x: -50 }}
        animate={{
          opacity: isVisible ? 1 : 0,
          x: isVisible ? 0 : -50,
        }}
        transition={{
          duration: 0.6,
          ease: "easeOut",
        }}
      >
        <motion.div
          style={{ y: textY }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
          className="border-neutral-200 dark:border-neutral-700 ml-[27px] flex h-4 w-4 items-center justify-center rounded-full border dark:border-0 shadow-sm bg-white"
        >
          <motion.div
            transition={{
              duration: 0.3,
            }}
            animate={{
              backgroundColor: "#10b981",
              borderColor: "#059669",
            }}
            className="h-2 w-2 rounded-full border !border-primary !bg-primary"
          />
        </motion.div>

        <motion.div
          style={{ y: textY }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
          className="ml-12 -mt-6 px-3 py-1 bg-white dark:bg-primary border dark:border-0 border-neutral-200 dark:border-neutral-700 rounded-full shadow-lg"
        >
          <span className="text-sm font-medium text-primary dark:text-white">
            {sectionNames[currentSection as keyof typeof sectionNames]}
          </span>
        </motion.div>

        <svg
          viewBox={`0 0 20 ${beamHeight}`}
          width="20"
          height={`${beamHeight}`}
          className="ml-4 block mt-4"
          aria-hidden="true"
        >
          <motion.path
            d={`M 1 0V -36 l 18 24 V ${beamHeight * 0.85} l -18 24V ${beamHeight}`}
            fill="none"
            stroke="#9091A0"
            strokeOpacity="0.16"
            transition={{
              duration: 10,
            }}
          />
          <motion.path
            d={`M 1 0V -36 l 18 24 V ${beamHeight * 0.85} l -18 24V ${beamHeight}`}
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="1.25"
            className="motion-reduce:hidden"
            transition={{
              duration: 10,
            }}
          />
          <defs>
            <motion.linearGradient id="gradient" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={y1} y2={y2}>
              <stop stopColor="#18CCFC" stopOpacity="0" />
              <stop stopColor="#18CCFC" />
              <stop offset="0.325" stopColor="#6344F5" />
              <stop offset="1" stopColor="#AE48FF" stopOpacity="0" />
            </motion.linearGradient>
          </defs>
        </svg>
      </motion.div>
      <div ref={contentRef}>{children}</div>
    </motion.div>
  )
}
