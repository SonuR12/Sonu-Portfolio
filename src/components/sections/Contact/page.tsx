"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FiMail, FiLinkedin, FiGithub } from "react-icons/fi"
import { FaWhatsapp } from "react-icons/fa"

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 light:bg-gradient-to-b from-white via-violet-50/20 to-neutral-50/80" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f0a_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f0a_1px,transparent_1px)] bg-[size:14px_24px]" />
      <div className="absolute right-0 top-0 -z-10 h-[300px] w-[300px] rounded-full bg-violet-400/20 dark:bg-violet-600/10 blur-[100px]" />

      <div className="container mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto space-y-12"
        >
          {/* Heading */}
          <div className="text-center space-y-4">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="px-3 py-1 text-sm text-primary dark:text-primary bg-violet-100 dark:bg-violet-900/30 rounded-full inline-block"
            >
              Say Hello 👋
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#6748ff] via-purple-600 to-[#6748ff] dark:from-[#6748ff] dark:via-purple-400 dark:to-fuchsia-400 text-transparent bg-clip-text">
              Let&apos;s Work Together
            </h2>

            <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto text-lg">
              Have a project in mind? I&apos;m always open to discussing new opportunities and ideas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
                  Contact Information
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Feel free to reach out through any of these channels. I typically respond within 24 hours.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    icon: FiMail,
                    text: "sonurai7011@gmail.com",
                    href: "mailto:sonurai7011@gmail.com",
                    color: "#EA4335", // Gmail Red
                  },
                  {
                    icon: FaWhatsapp,
                    text: "+91 9905757864",
                    href: "tel:+91 9905757864",
                    color: "#25D366", // WhatsApp Green
                  },
                  {
                    icon: FiLinkedin,
                    text: "Sonu Rai",
                    href: "https://www.linkedin.com/in/sonu-rai-r12/",
                    color: "#0A66C2", // LinkedIn Blue
                  },
                  {
                    icon: FiGithub,
                    text: "SonuR12",
                    href: "https://github.com/SonuR12",
                    color: "#333333", // GitHub Gray
                  },
                ].map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.href}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-neutral-900 border transition-all group hover:shadow-lg"
                    style={{ borderColor: "#e5e7eb" }} // default gray border
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.borderColor = item.color)
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.borderColor = "#e5e7eb")
                    }
                  >
                    <span
                      className="p-2 rounded-lg transition-colors"
                      style={{ backgroundColor: "rgba(0,0,0,0.05)", color: item.color }}
                    >
                      <item.icon className="w-5 h-5" />
                    </span>
                    <span className="text-neutral-700 dark:text-neutral-300 font-medium">
                      {item.text}
                    </span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.form
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="space-y-6 p-8 rounded-2xl border border-violet-200 dark:border-violet-800/50 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl shadow-lg hover:shadow-xl transition-all"
            >
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-6">
                Send a Message
              </h3>
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Name
                </label>
                <Input
                  className="rounded-lg border-violet-200 dark:border-violet-800/50 focus:ring-violet-500 bg-white/50 dark:bg-neutral-800/50"
                  placeholder="Your name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Email
                </label>
                <Input
                  type="email"
                  className="rounded-lg border-violet-200 dark:border-violet-800/50 focus:ring-violet-500 bg-white/50 dark:bg-neutral-800/50"
                  placeholder="your.email@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Message
                </label>
                <Textarea
                  className="rounded-lg border-violet-200 dark:border-violet-800/50 focus:ring-violet-500 bg-white/50 dark:bg-neutral-800/50 min-h-[120px]"
                  placeholder="Your message..."
                />
              </div>
              <Button
                size="lg"
                className="w-full rounded-xl bg-gradient-to-r from-[#6748ff] via-purple-600 to-[#6748ff] dark:from-[#6748ff] dark:via-purple-400 dark:to-fuchsia-400 text-white shadow-lg shadow-violet-600/20 hover:shadow-violet-600/40 transition-all"
              >
                Send Message
              </Button>
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
