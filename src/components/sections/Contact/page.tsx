"use client";

import { motion } from "framer-motion";
import { FiGithub } from "react-icons/fi";
// import { FaWhatsapp } from "react-icons/fa";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import emailjs from "emailjs-com";
import { useRef, useState } from "react";
import { toast, Toaster } from "sonner";
import Image from "next/image";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    try {
      setLoading(true);
      
      const result = await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "emailjs_service_id",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "emailjs_template_id",
        form.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "emailjs_public_key"
      );

      if (result.status === 200) {
        toast.success("Message sent successfully!", {
          style: {
            color: '#22c55e',
            background: '#fff'
          }
        });
        form.current.reset();
      }
    } catch (error) {
      toast.error("Failed to send, use email to send message" , {
        style: {
          color: '#ef4444',
          background: '#fff'
        }
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-violet-50/30 to-neutral-50/80 dark:from-neutral-950 dark:via-violet-950/20 dark:to-neutral-900/80" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f0a_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f0a_1px,transparent_1px)] bg-[size:14px_24px]" />
      <div className="absolute right-0 top-40 -z-10 h-[300px] w-[300px] rounded-full bg-violet-500/90 dark:bg-violet-600/90 blur-[100px]" />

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
              👋 Let&apos;s Connect
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#6748ff] via-purple-600 to-[#6748ff] dark:from-[#6748ff] dark:via-purple-400 dark:to-fuchsia-400 text-transparent bg-clip-text">
              Say Hello & Let&apos;s Work Together
            </h2>

            <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto text-lg">
              Have a project in mind? I&apos;m always open to discussing new
              opportunities and ideas.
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
                  Feel free to reach out through any of these channels. I
                  typically respond within 24 hours.
                </p>
              </div>

              <div className="space-y-4">
                {/* Email */}
                <motion.a
                  href={`mailto:${process.env.NEXT_PUBLIC_EMAIL || "gmail_id"}`}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-neutral-900/40 
                  border border-gray-200 dark:border-neutral-700 transition-all 
                  hover:shadow-lg hover:border-[#EA4335] dark:hover:border-[#EA4335]"
                >
                  <span className="p-2 w-9 rounded-lg bg-[rgba(0,0,0,0.05)] text-[#EA4335]">
                    {/* <FiMail className="w-5 h-5" /> */}
                    <Image
                                src="/svg/gmail.svg"
                                alt="Bracket Icon"
                                height={30}
                                width={30}
                              />
                  </span>
                  <span className="text-neutral-700 dark:text-neutral-300 font-medium">
                    {process.env.NEXT_PUBLIC_EMAIL || "gmail_id"}
                  </span>
                </motion.a>

                {/* WhatsApp */}
                {/* <motion.a
                  href={`tel:${process.env.NEXT_PUBLIC_PHONE || "phone_number"}`}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-neutral-900/40 
                  border border-gray-200 dark:border-neutral-700 transition-all 
                  hover:shadow-lg hover:border-[#25D366] dark:hover:border-[#25D366]"
                >
                  <span className="p-2 rounded-lg bg-[rgba(0,0,0,0.05)] text-[#25D366]">
                    <FaWhatsapp className="w-5 h-5" />
                  </span>
                  <span className="text-neutral-700 dark:text-neutral-300 font-medium">
                    {process.env.NEXT_PUBLIC_PHONE || "phone_number"}
                  </span>
                </motion.a> */}

                {/* LinkedIn */}
                <motion.a
                  href={process.env.NEXT_PUBLIC_LINKEDIN_URL || "linkdin_url"}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-neutral-900/40 
                  border border-gray-200 dark:border-neutral-700 transition-all 
                  hover:shadow-lg hover:border-[#0A66C2] dark:hover:border-[#0A66C2]"
                >
                  <span className="p-2 rounded-lg bg-[rgba(0,0,0,0.05)] text-[#0A66C2]">
                    {/* <FiLinkedin className="w-5 h-5" /> */}
                     <Image
                                src="/svg/linkdin.svg"
                                alt="Bracket Icon"
                                height={30}
                                width={30}
                              />
                  </span>
                  <span className="text-neutral-700 dark:text-neutral-300 font-medium">
                    Sonu Rai
                  </span>
                </motion.a>

                {/* GitHub */}
                <motion.a
                  href={`https://github.com/${process.env.NEXT_PUBLIC_GITHUB_USERNAME || "github_username"}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-neutral-900/40 
                  border border-gray-200 dark:border-neutral-700 transition-all 
                  hover:shadow-lg hover:border-[#333333] dark:hover:border-[#b8b8b8]"
                >
                  <span className="p-2 rounded-lg bg-[rgba(0,0,0,0.05)] text-[#333333]">
                    <FiGithub className="w-5 h-5" />
                  </span>
                  <span className="text-neutral-700 dark:text-neutral-300 font-medium">
                    {process.env.NEXT_PUBLIC_GITHUB_USERNAME || "github_username"}
                  </span>
                </motion.a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.form
              ref={form}
              onSubmit={sendEmail}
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
                  name="name"
                  autoComplete="off"
                  className="rounded-lg border-violet-200 dark:border-violet-800/50 focus:ring-violet-500 bg-white/50 dark:bg-neutral-800/50"
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Email
                </label>
                <Input
                  name="email"
                  type="email"
                  className="rounded-lg border-violet-200 dark:border-violet-800/50 focus:ring-violet-500 bg-white/50 dark:bg-neutral-800/50"
                  placeholder="email@example.com"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Message
                </label>
                <Textarea
                  name="message"
                  className="rounded-lg border-violet-200 dark:border-violet-800/50 focus:ring-violet-500 bg-white/50 dark:bg-neutral-800/50 min-h-[120px]"
                  placeholder="Your message..."
                  required
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={loading}
                className="w-full rounded-md cursor-pointer bg-gradient-to-r from-[#6748ff] via-purple-600 to-[#6748ff] dark:from-[#6748ff] dark:via-purple-400 dark:to-fuchsia-400 text-white shadow-lg shadow-violet-600/20 hover:shadow-violet-600/40 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Send Message"}
              </Button>
            </motion.form>
          </div>
        </motion.div>
          <Toaster />
      </div>
    </section>
  );
}
