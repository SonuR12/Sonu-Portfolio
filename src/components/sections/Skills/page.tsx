"use client"

import { motion } from "framer-motion"
import { SiReact, SiNextdotjs, SiTypescript, SiNodedotjs, SiTailwindcss, SiPython } from "react-icons/si"

export default function Skills() {
  const skills = [
    { name: "React", level: 90, icon: SiReact, color: "text-blue-500" },
    { name: "TypeScript", level: 85, icon: SiTypescript, color: "text-blue-600" },
    { name: "Next.js", level: 88, icon: SiNextdotjs, color: "text-neutral-900 dark:text-white" },
    { name: "Node.js", level: 80, icon: SiNodedotjs, color: "text-green-600" },
    { name: "Python", level: 75, icon: SiPython, color: "text-yellow-500" },
    { name: "Tailwind CSS", level: 92, icon: SiTailwindcss, color: "text-cyan-500" },
  ]

  return (
    <section id="skills" className="py-20 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto space-y-12"
        >
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold  text-primary">
              Skills & Technologies
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              My expertise spans across various modern web technologies, allowing me to build complete and scalable
              applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative p-6 rounded-2xl border border-violet-200 dark:border-violet-800 bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm"
              >
                <div className="flex items-center gap-4 mb-4">
                  <skill.icon className={`w-8 h-8 ${skill.color}`} />
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">{skill.name}</h3>
                  <span className="ml-auto text-sm text-neutral-600 dark:text-neutral-400">{skill.level}%</span>
                </div>
                <div className="h-2 w-full bg-violet-100 dark:bg-violet-900/30 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="h-full bg-gradient-to-r from-violet-600 to-purple-600 dark:from-violet-400 dark:to-purple-400"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
