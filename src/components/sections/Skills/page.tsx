"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { DiJava } from "react-icons/di";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiNextdotjs,
  SiTypescript,
  SiFlutter,
  SiDart,
} from "react-icons/si";

const skills = [
  { name: "Next JS", icon: SiNextdotjs, color: "text-neutral-900 dark:text-white", level: 88 },
  { name: "React JS", icon: SiReact, color: "text-blue-400", level: 90 },
  { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400", level: 92 },
  { name: "Node JS", icon: SiNodedotjs, color: "text-green-600", level: 85 },
  { name: "Express JS", icon: SiExpress, color: "text-neutral-800 dark:text-white", level: 82 },
  { name: "Mongo DB", icon: SiMongodb, color: "text-green-700", level: 80 },
  { name: "HTML5", icon: SiHtml5, color: "text-orange-600", level: 95 },
  { name: "CSS3", icon: SiCss3, color: "text-blue-500", level: 90 },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-600", level: 86 },
  { name: "Java", icon: DiJava, color: "text-red-600", level: 75 },
  { name: "Flutter", icon: SiFlutter, color: "text-sky-500", level: 70 },
  { name: "Dart", icon: SiDart, color: "text-blue-500", level: 68 },
];

const floatingObjects = [
  { type: "circle", size: 40, top: "70%", left: "80%", color: "bg-violet-400/40", duration: 8, delay: 1 },
  { type: "square", size: 32, top: "50%", left: "5%", color: "bg-pink-400/30", duration: 5, delay: 0.5 },
  // { type: "triangle", size: 36, top: "60%", left: "25%", color: "bg-yellow-400/20", duration: 10, delay: 0.6 },
  { type: "circle", size: 50, top: "15%", left: "50%", color: "bg-violet-300/20", duration: 12, delay: 0 },
  { type: "square", size: 28, top: "25%", left: "90%", color: "bg-blue-400/30", duration: 7, delay: 2 },
  // { type: "triangle", size: 42, top: "75%", left: "15%", color: "bg-purple-400/25", duration: 9, delay: 1.5 },
  { type: "circle", size: 35, top: "35%", left: "75%", color: "bg-indigo-400/35", duration: 6, delay: 0.8 },
];

export default function Skills() {
  // Restore scroll position on reload
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const savedScroll = sessionStorage.getItem("skillsScroll");
    if (savedScroll) window.scrollTo(0, parseInt(savedScroll, 10));
  }, []);

  // Save scroll position
  useEffect(() => {
    const handleScroll = () => {
      sessionStorage.setItem("skillsScroll", window.scrollY.toString());
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="skills" className="relative py-20 px-6 overflow-hidden">
      {/* Floating and rotating animated objects */}
      {floatingObjects.map((obj, i) => {
        const isCircle = obj.type === "circle";
        const isSquare = obj.type === "square";
        const isTriangle = obj.type === "triangle";
        
        return (
          <motion.div
            key={`${obj.type}-${obj.top}-${obj.left}-${i}`}
            className={`absolute will-change-transform ${
              isCircle ? "rounded-full" : ""
            } ${obj.color}`}
            style={{
              width: isTriangle ? 0 : obj.size,
              height: isTriangle ? 0 : obj.size,
              top: obj.top,
              left: obj.left,
              ...(isTriangle && {
                borderLeft: `${obj.size/2}px solid transparent`,
                borderRight: `${obj.size/2}px solid transparent`,
                borderBottom: `${obj.size}px solid currentColor`,
                backgroundColor: "transparent",
              }),
            }}
            animate={{
              y: isCircle ? [0, -35, 0] : [0, -25, 0],
              rotate: isSquare || isTriangle ? [0, 360] : 0,
            }}
            transition={{
              y: {
                duration: obj.duration,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
                delay: obj.delay,
              },
              rotate: {
                duration: isSquare ? obj.duration * 1.2 : obj.duration * 1.8,
                repeat: Infinity,
                ease: "linear",
                delay: obj.delay + 0.5,
              },
            }}
          />
        );
      })}

      {/* Additional animated background shapes */}
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-10 left-10 w-40 h-40 bg-purple-400/20 rounded-full blur-3xl will-change-transform"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 right-20 w-32 h-32 bg-violet-400/30 rounded-full blur-2xl will-change-transform"
        />
      </div>

      {/* Skills content */}
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="space-y-12"
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#6748ff] via-purple-600 to-[#6748ff] dark:from-[#6748ff] dark:via-purple-400 dark:to-fuchsia-400 text-transparent bg-clip-text">
              Skills & Technologies
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              I specialize in building full-stack web and mobile applications using the latest technologies.
            </p>
          </div>

          {/* Skill Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true }}
                className="relative p-6 rounded-2xl border border-dashed border-violet-300 dark:border-violet-800 bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm"
              >
                <div className="flex items-center gap-4 mb-4">
                  <skill.icon className={`w-8 h-8 ${skill.color}`} />
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">{skill.name}</h3>
                  <span className="ml-auto text-sm text-neutral-600 dark:text-neutral-400">{skill.level}%</span>
                </div>
                <div className="h-2 w-full bg-violet-100 dark:bg-violet-900/30 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ x: "-100%" }}
                    whileInView={{ x: 0 }}
                    transition={{ duration: 1, ease: "easeOut", delay: index * 0.05 }}
                    viewport={{ once: true }}
                    style={{ width: `${skill.level}%` }}
                    className="h-full bg-gradient-to-r from-violet-600 to-purple-600 dark:from-violet-400 dark:to-purple-400"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* "More coming soon" card */}
          <div className="flex justify-center mt-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="p-6  rounded-2xl border border-dashed border-violet-300 dark:border-violet-700 bg-white/40 dark:bg-neutral-800/40 backdrop-blur-sm text-center"
            >
              <p className="text-lg font-medium text-neutral-800 dark:text-neutral-200">And many more skills...</p>
              <motion.span
                className="text-violet-600 dark:text-violet-400 text-xl font-bold"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ repeat: Infinity, duration: 1.2 }}
              >
                Coming Soon 🚀
              </motion.span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
