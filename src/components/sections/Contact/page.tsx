"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FiMail, FiPhone, FiLinkedin, FiGithub } from "react-icons/fi"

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
  Let's Work Together
</h2>

            <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto text-lg">
              Have a project in mind? I'm always open to discussing new opportunities and ideas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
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
                  { icon: FiMail, text: "sonu.rai@example.com", href: "mailto:sonu.rai@example.com" },
                  { icon: FiPhone, text: "+1 (555) 123-4567", href: "tel:+15551234567" },
                  { icon: FiLinkedin, text: "LinkedIn Profile", href: "#" },
                  { icon: FiGithub, text: "GitHub Profile", href: "#" },
                ].map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.href}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-neutral-900 border border-violet-200 dark:border-violet-800/50 hover:border-violet-400 dark:hover:border-violet-600 transition-all hover:shadow-lg hover:shadow-violet-500/10 group"
                  >
                    <span className="p-2 rounded-lg bg-violet-50 dark:bg-violet-900/50 text-violet-600 dark:text-violet-400 group-hover:bg-violet-100 dark:group-hover:bg-violet-900 transition-colors">
                      <item.icon className="w-5 h-5" />
                    </span>
                    <span className="text-neutral-700 dark:text-neutral-300 font-medium">{item.text}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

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
                <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Name</label>
                <Input 
                  className="rounded-lg border-violet-200 dark:border-violet-800/50 focus:ring-violet-500 bg-white/50 dark:bg-neutral-800/50" 
                  placeholder="Your name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Email</label>
                <Input 
                  type="email" 
                  className="rounded-lg border-violet-200 dark:border-violet-800/50 focus:ring-violet-500 bg-white/50 dark:bg-neutral-800/50" 
                  placeholder="your.email@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Message</label>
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
