"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { HiArrowRight } from "react-icons/hi2";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MovingBorderButton } from "@/components/ui/moving-border";

export default function HeroSection() {
  const roles = ["🌐 Web Developer", "📱 App Developer", "⚡ Full Stack Developer"];
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 2500); // change role every 2.5s
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white via-violet-50/50 to-neutral-50/80 dark:from-neutral-950 dark:via-violet-950/30 dark:to-neutral-900/50" />

      <div className="relative z-10 container mx-auto px-6">
        <div className="flex justify-between items-center gap-10 flex-col-reverse md:flex-row">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8 flex-1"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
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
                  Hello, I'm{" "}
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
                transition={{ duration: 0.6 }}
                className="text-xl font-medium text-primary dark:text-violet-400 flex items-center gap-2"
              >
                {roles[currentRole]}
              </motion.p>

              <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-xl">
                A passionate Full Stack Developer crafting exceptional digital
                experiences with modern technologies and clean design.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link href="#project" className="flex items-center ">
                  <Button
                    size="lg"
                    className="group rounded-full cursor-pointer bg-primary text-white px-8"
                  >
                    View Projects
                    <HiArrowRight className="ml-2 group-hover:translate-x-1 transition" />
                  </Button>
                </Link>
                <MovingBorderButton
                  borderRadius="2rem"
                  className="bg-white dark:bg-slate-900 text-primary dark:text-white border-neutral-200 dark:border-slate-800"
                  borderClassName="bg-[radial-gradient(#8b5cf6_40%,transparent_60%)]"
                  containerClassName="h-12 w-40"
                >
                  Download CV
                </MovingBorderButton>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-4 pt-4">
                {[
                  { icon: FaGithub, href: "#" },
                  { icon: FaLinkedin, href: "#" },
                  { icon: FaTwitter, href: "#" },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="p-2 text-violet-600 hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300 transition"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <social.icon className="w-6 h-6" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex-1 max-w-md"
          >
            <div className="relative w-full h-full mx-auto">
              {/* Decorative Elements */}
              <div className="absolute inset-0 rounded-full blur-3xl bg-gradient-to-tr from-violet-400/20 via-purple-400/20 to-fuchsia-400/20 scale-110" />
              <motion.div
                animate={{
                  y: [-8, 8, -8],
                  rotate: [0, 1, 0],
                }}
                transition={{
                  repeat: Number.POSITIVE_INFINITY,
                  duration: 5,
                  ease: "easeInOut",
                }}
                className="relative w-80 h-80 rounded-3xl overflow-hidden border-2 border-violet-200/50 dark:border-violet-800/50 shadow-2xl"
              >
                <Image
                  src="/Images/profile_picture.png"
                  alt="Sonu Rai"
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
