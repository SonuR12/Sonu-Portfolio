"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { HiArrowRight } from "react-icons/hi2";
import { FaGithub, FaWhatsapp } from "react-icons/fa";
import { useEffect, useState } from "react";
import Link from "next/link";
import { MovingBorderButton } from "@/components/ui/moving-border";

export default function HeroSection() {
  const roles = [
    "🌐 Web Developer",
    "📱 App Developer",
    "⚡ Full Stack Developer",
  ];
  const [currentRole, setCurrentRole] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <section
      id="home"
      className="relative h-full xl:h-screen flex items-center justify-center overflow-hidden pb-10 xl:pb-0"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white via-violet-50/50 to-neutral-50/80 dark:from-neutral-950 dark:via-violet-950/30 dark:to-neutral-900/50" />

      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-30 dark:opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8b5cf6_1px,transparent_1px),linear-gradient(to_bottom,#8b5cf6_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      </div>

      {/* Floating geometric shapes - different animations for mobile/desktop */}
      <motion.div
        animate={isMobile ? {} : { y: [0, -20, 0], rotate: [0, 180, 360] }}
        transition={
          isMobile
            ? {}
            : {
                duration: 20,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }
        }
        className="absolute top-20 left-10 w-32 h-32 border-2 border-violet-300/30 dark:border-violet-600/30 rounded-full hidden md:block"
      />
      <motion.div
        animate={isMobile ? {} : { y: [0, 30, 0], rotate: [0, -180, -360] }}
        transition={
          isMobile
            ? {}
            : {
                duration: 25,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }
        }
        className="absolute bottom-32 left-1/2 top-1/2 w-0 h-0 hidden md:block"
        style={{
          borderLeft: "40px solid transparent",
          borderRight: "40px solid transparent",
          borderBottom: "70px solid rgba(168, 85, 247, 0.3)",
        }}
      />
      <motion.div
        animate={isMobile ? {} : { y: [0, -15, 0], x: [0, 10, 0] }}
        transition={
          isMobile
            ? {}
            : {
                duration: 15,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }
        }
        className="absolute bottom-1/8 left-1/3 w-16 h-16 bg-gradient-to-br from-violet-400/20 to-purple-400/20 blur-sm hidden md:block"
        style={{
          transform: "rotate(45deg)",
          borderRadius: "0.25rem",
        }}
      />
      <motion.div
        animate={isMobile ? {} : { y: [0, 30, 0], rotate: [0, -180, -360] }}
        transition={
          isMobile
            ? {}
            : {
                duration: 25,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }
        }
        className="absolute bottom-32 right-16 w-24 h-24 border-2 border-purple-300/30 dark:border-purple-600/30 rounded-lg rotate-45 hidden md:block"
      />
      <motion.div
        animate={isMobile ? {} : { y: [0, -15, 0], x: [0, 10, 0] }}
        transition={
          isMobile
            ? {}
            : {
                duration: 15,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }
        }
        className="absolute top-1/3 right-1/4 w-16 h-16 bg-gradient-to-br from-violet-400/20 to-purple-400/20 rounded-full blur-sm hidden md:block"
      />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(139,92,246,0.15),transparent)] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(139,92,246,0.3),transparent)]" />

      <div className="relative z-10 container mx-auto px-6 mt-8 sm:mt-10 h-full flex items-center">
        <div className="flex justify-between items-center gap-10 sm:gap-0 xl:gap-10 flex-col-reverse xl:flex-row w-full">
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, y: isMobile ? 10 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: isMobile ? 0.5 : 0.8, ease: "easeOut" }}
            className="space-y-8 flex-1"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: isMobile ? 0 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: isMobile ? 0.1 : 0.2,
                duration: isMobile ? 0.4 : 0.8,
              }}
              className="flex items-center gap-2"
            >
              <span className="flex items-center gap-2 px-3 py-1 text-sm bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-400 rounded-full border border-violet-200 dark:border-violet-800">
                <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
                Available for Work
              </span>
            </motion.div>

            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                <span className="text-neutral-800 dark:text-neutral-200">
                  Hello, I&apos;m{" "}
                </span>
                <span className="bg-gradient-to-r from-[#6748ff] via-purple-600 to-[#6748ff] dark:from-[#6748ff] dark:via-purple-400 dark:to-fuchsia-400 text-transparent bg-clip-text">
                  Sonu Rai
                </span>
              </h1>

              {/* Dynamic Roles */}
              <motion.p
                key={currentRole}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="text-xl font-medium text-primary dark:text-violet-400 flex items-center gap-2"
              >
                {roles[currentRole]}
              </motion.p>

              <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-xl">
                A passionate{" "}
                <span className="text-primary dark:text-purple-500/90 font-semibold">
                  Software Engineer
                </span>{" "}
                crafting exceptional digital experiences with modern
                technologies and clean design.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Button
                  size="lg"
                  onClick={() => {
                    const section = document.getElementById("project");
                    if (section) section.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group rounded-full cursor-pointer bg-primary text-white px-8"
                >
                  View Projects
                  <HiArrowRight className="ml-2 group-hover:translate-x-1 transition" />
                </Button>

                <Link
                  href={process.env.NEXT_PUBLIC_RESUME_URL || "drive_link_to_your_CV"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer"
                >
                  {!isMobile ? (
                    <MovingBorderButton
                      borderRadius="2rem"
                      className="cursor-pointer hover:text-violet-900 bg-white/80 font-semibold dark:bg-slate-900/60 hover:dark:text-violet-400 text-primary dark:text-white border-neutral-200 dark:border-slate-800 transition-colors duration-200"
                      borderClassName="bg-[radial-gradient(#8b5cf6_40%,transparent_60%)]"
                      containerClassName="h-12 w-40"
                    >
                      Download CV
                    </MovingBorderButton>
                  ) : (
                    <Button className="px-6 py-3 w-40 h-12 rounded-[2rem] text-sm font-semibold bg-transparent dark:bg-slate-900/20 hover:dark:text-violet-400 text-primary dark:text-white border border-neutral-200 dark:border-slate-800 hover:text-violet-700 transition-colors duration-300">
                      Download CV
                    </Button>
                  )}
                </Link>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-4 pt-4">
                <a
                  href="https://github.com/SonuR12"
                  className="p-2 text-gray-800 hover:text-black dark:text-gray-300 dark:hover:text-white transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub className="w-6 h-6" />
                </a>
                <a
                  href={process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/in/sonu-rai-r12/"}
                  className="p-2 text-[#0A66C2] hover:text-[#004182] transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/svg/linkdin.svg"
                    alt="Bracket Icon"
                    height={30}
                    width={30}
                  />
                </a>
                {/* <a
                  href={`tel:${process.env.NEXT_PUBLIC_PHONE || "+91 9905757864"}`}
                  className="p-2 text-[#25D366] hover:text-[#128C7E] transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaWhatsapp className="w-6 h-6" />
                </a> */}

                <a
                  href={`mailto:${process.env.NEXT_PUBLIC_EMAIL || "sonurai7011@gmail.com"}`}
                  className="p-1 w-9 text-[#25D366] hover:text-[#128C7E] transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/svg/gmail.svg"
                    alt="Bracket Icon"
                    height={30}
                    width={30}
                  />
                </a>
              </div>
            </div>
          </motion.div>

         {/* Right image stack */}
          <motion.div
            initial={{ opacity: 0, scale: isMobile ? 0.98 : 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: isMobile ? 0.5 : 0.8, delay: isMobile ? 0.1 : 0.2 }}
            className="relative flex-1 max-w-lg sm:ml-12 xl:mr-0 sm:mt-10 xl:mt-0"
          >
            <div className="relative w-full h-full mx-auto">
              {/* Decorative Background */}
              <div className={`absolute top-6 left-28 md:-left-8 md:top-0 h-82 w-70 sm:hidden md:inline md:h-full md:w-full inset-0 rounded-3xl blur-3xl bg-gradient-to-tr from-violet-400/30 via-purple-400/30 to-fuchsia-400/30 scale-110 ${isMobile ? '' : 'animate-pulse'}`} />

              <div className="relative w-[500px] h-[330px] sm:h-[500px] mx-auto">
                {/* Main Center Image (picture1) → hidden on small screens */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="absolute w-80 h-80 top-16 left-16 z-30 rounded-3xl overflow-hidden shadow-2xl border-2 border-violet-200 dark:border-violet-700 bg-white dark:bg-neutral-800 hidden sm:block"
                >
                  <Image
                    src="/Images/profile_picture1.png"
                    alt="Main Portfolio"
                    fill
                    sizes="320px"
                    priority
                    className="object-cover sm:hover:scale-105 sm:transition-transform sm:duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-violet-600/20 to-transparent" />
                </motion.div>

                {/* Left Side Image (picture2) → always visible, centered on mobile */}
                  <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 120,
                    damping: 18,
                    delay: isMobile ? 0.1 : 0.6,
                  }}
                  className="absolute sm:hidden w-1/2 aspect-[4/5] top-8 left-1/2 -translate-x-1/2 z-20 rounded-2xl overflow-hidden shadow-xl border-3 border-violet-200 dark:border-violet-700 rotate-0 will-change-transform"
                >
                  <Image
                    src="/Images/profile_picture2.png"
                    alt="Portfolio Side 1"
                    fill
                    sizes="50vw"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/30 to-transparent" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: isMobile ? 0 : -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: isMobile ? 0.2 : 0.6, duration: isMobile ? 0.4 : 0.6 }}
                  className="absolute hidden sm:block w-40 aspect-[4/5] top-8 translate-x-0 -left-10 z-20 rounded-2xl overflow-hidden shadow-xl border-3 border-violet-200 dark:border-violet-700 rotate-[-8deg] hover:rotate-[-4deg] transition-transform duration-300"
                >
                  <Image
                    src="/Images/profile_picture2.png"
                    alt="Portfolio Side 1"
                    fill
                    sizes="160px"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/30 to-transparent" />
                </motion.div>

                {/* Right Side Image (picture3) → hidden on small screens */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="absolute w-40 h-48 top-8 right-3 z-20 rounded-2xl overflow-hidden shadow-xl border-3 border-violet-200 dark:border-violet-700 rotate-[8deg] sm:hover:rotate-[4deg] sm:transition-transform sm:duration-300 hidden sm:block"
                >
                  <Image
                    src="/Images/profile_picture3.png"
                    alt="Portfolio Side 2"
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-bl from-fuchsia-500/30 to-transparent" />
                </motion.div>

                {/* Floating Elements - disabled on mobile */}
                {!isMobile && (
                  <>
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                      }}
                      className="absolute w-6 h-6 bg-violet-400 rounded-full top-0 right-20 opacity-60"
                    />
                    <motion.div
                      animate={{ y: [0, 15, 0] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                        delay: 1,
                      }}
                      className="absolute w-4 h-4 bg-purple-400 rounded-full bottom-4 left-8 opacity-60"
                    />
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                        delay: 2,
                      }}
                      className="absolute w-3 h-3 bg-fuchsia-400 rounded-full top-16 left-4 opacity-60"
                    />
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}