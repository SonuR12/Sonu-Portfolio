"use client";

import { motion, useAnimation, useInView } from "framer-motion";
import Image from "next/image";
import { FaCode, FaGraduationCap, FaCertificate } from "react-icons/fa";
import { useRef, useEffect } from "react";

interface Education {
  institution: string;
  degree: string;
  period: string;
  details: string;
  skills: string[];
}

interface Certificate {
  name: string;
  issuer: string;
  date: string;
  id: string;
  type: string;
}

interface FloatingObject {
  size: number;
  top: string;
  left: string;
  color: string;
  duration: number;
  delay: number;
}

export default function About() {
  const floatingObjects: FloatingObject[] = [
    {
      size: 24,
      top: "10%",
      left: "15%",
      color: "bg-purple-500/30",
      duration: 6,
      delay: 0,
    },
    {
      size: 40,
      top: "70%",
      left: "80%",
      color: "bg-violet-400/40",
      duration: 8,
      delay: 1,
    },
    {
      size: 32,
      top: "50%",
      left: "5%",
      color: "bg-pink-400/30",
      duration: 5,
      delay: 0.5,
    },
    {
      size: 20,
      top: "30%",
      left: "60%",
      color: "bg-indigo-400/40",
      duration: 7,
      delay: 0.8,
    },
    {
      size: 28,
      top: "20%",
      left: "75%",
      color: "bg-teal-400/30",
      duration: 9,
      delay: 1.2,
    },
    {
      size: 36,
      top: "60%",
      left: "25%",
      color: "bg-yellow-400/20",
      duration: 10,
      delay: 0.6,
    },
    {
      size: 22,
      top: "80%",
      left: "40%",
      color: "bg-red-400/30",
      duration: 7,
      delay: 1.5,
    },
    {
      size: 50,
      top: "15%",
      left: "50%",
      color: "bg-violet-300/20",
      duration: 12,
      delay: 0,
    },
  ];

  const education: Education[] = [
    {
      institution: "ADGIPS (GSSIPU)",
      degree: "B.TECH CSE",
      period: "2023 - Present",
      details: "GPA: 8.8/10",
      skills: [
        "Computer science fundamentals",
        "MERN stack",
        "Flutter",
        "Java",
        "Node.js",
      ],
    },
  ];

  const certificates: Certificate[] = [
    {
      name: "Generative AI",
      issuer: "Google",
      date: "Apr 2025",
      id: "14653895",
      type: "Certificate",
    },
    {
      name: "Artificial Intelligence & Machine Learning",
      issuer: "IBM",
      date: "Aug 2025",
      id: "STU66a63841087df1722169409",
      type: "Certificate",
    },
    {
      name: "Skill Boost Arcade Base Camp",
      issuer: "Google",
      date: "Apr 2025",
      id: "14547654",
      type: "Certificate",
    },
  ];
  const configuredCertificationCount = Number.parseInt(
    process.env.NEXT_PUBLIC_CERTIFICATIONS_COUNT || "",
    10
  );
  const certificationCount =
    Number.isInteger(configuredCertificationCount) &&
    configuredCertificationCount >= certificates.length
      ? configuredCertificationCount
      : certificates.length;

  // Scroll-triggered underline for About Me
  const aboutRef = useRef(null);
  const inView = useInView(aboutRef, { once: true, margin: "-100px" });
  const controls = useAnimation();

  useEffect(() => {
    if (inView) controls.start({ width: "100%" });
  }, [inView, controls]);

  return (
    <section
      id="about"
      className="relative py-0 sm:py-20 px-6 overflow-hidden bg-transparent"
    >
      {/* Floating Objects */}
      {floatingObjects.map((obj, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full ${obj.color}`}
          style={{
            width: obj.size,
            height: obj.size,
            top: obj.top,
            left: obj.left,
          }}
          animate={{ y: [0, -25, 0], rotate: [0, 180, 0] }}
          transition={{
            duration: obj.duration,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
            delay: obj.delay,
          }}
        />
      ))}

      {/* Radial Glow Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_-10%,rgba(139,92,246,0.12),transparent)] dark:bg-transparent" />

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 py-20 space-y-16">
        {/* Profile Section */}
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 flex justify-center"
          >
            <div className="relative w-72 h-80 rounded-3xl overflow-hidden shadow-2xl border-2 border-violet-200 dark:border-violet-700 bg-white dark:bg-neutral-800">
              <div className="absolute -inset-4 bg-gradient-to-tr from-violet-400/20 to-fuchsia-400/20 rounded-3xl blur-2xl" />
              <Image
                src="/Images/profile_picture1.png"
                alt="About Sonu Rai"
                fill
                sizes="288px"
                priority
                className="object-cover hover:scale-105 transition-transform duration-500 relative z-10"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-violet-600/20 to-transparent z-10" />
            </div>
          </motion.div>

          {/* About Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 space-y-6 text-center md:text-left"
          >
            <h2
              ref={aboutRef}
              className="text-4xl md:text-5xl font-bold relative inline-block"
            >
              <span className="text-neutral-800 dark:text-neutral-200">
                About{" "}
              </span>
              <span className="bg-gradient-to-r from-[#6748ff] via-purple-600 to-fuchsia-500 text-transparent bg-clip-text">
                Me
              </span>
              <motion.span
                initial={{ width: 0 }}
                animate={controls}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="block h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full mt-1"
              />
            </h2>
            <p className="text-lg text-neutral-700 dark:text-neutral-100 leading-relaxed max-w-2xl">
              Hi, I&apos;m{" "}
              <span className="font-semibold dark:text-purple-400 text-primary">
                Sonu Rai
              </span>
              , a passionate{" "}
              <span className="font-semibold dark:text-purple-400 text-primary">
                Software Engineer & Full-Stack Developer
              </span>{" "}
              who loves blending functionality with beautiful UI. With
              experience in{" "}
              <span className="font-semibold">
                web & mobile app development
              </span>
              , I aim to craft seamless and modern digital experiences that
              engage users and deliver results.
            </p>

            <p className="text-lg text-neutral-700 dark:text-neutral-100 leading-relaxed max-w-2xl">
              When I&apos;m not coding, I explore the latest in design trends,
              optimize performance, and build side projects to sharpen my
              skills. I believe in clean design, efficient code, and creating
              products that make a difference.
            </p>

            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 dark:from-violet-600/10 dark:to-fuchsia-600/10 rounded-xl border border-violet-300/40 dark:border-violet-700 shadow-md"
            >
              <FaCode className="text-violet-600 dark:text-violet-400  h-20 w-20 sm:h-10 sm:w-10 " />
              <p className="text-neutral-700 dark:text-neutral-100 text-sm md:text-base">
                I specialize in creating responsive websites, scalable backends,
                and smooth mobile applications.
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Academic Background */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            <FaGraduationCap /> Academic Background
          </h3>
          <div className="relative ml-4">
            {education.map((edu, idx) => (
              <EducationItem key={idx} edu={edu} idx={idx} />
            ))}
          </div>
        </div>

        {/* Certificates */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            <FaCertificate /> Certificates
            <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
              ({certificationCount})
            </span>
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {certificates.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="p-4 bg-gradient-to-tr from-violet-50 to-fuchsia-50 dark:from-violet-900/20 dark:to-fuchsia-900/20 rounded-xl shadow-lg border border-violet-200 dark:border-violet-700"
              >
                <div className="flex items-baseline justify-between mb-2">
                  <h4 className="font-semibold text-violet-600 dark:text-violet-400">
                    {cert.name}
                  </h4>
                  <span className="text-xs px-2 py-1 bg-violet-200/50 dark:bg-violet-700/30 rounded-full">
                    {cert.type}
                  </span>
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {cert.issuer} • {cert.date}
                </p>
                {cert.id && (
                  <p className="text-xs text-neutral-500 dark:text-neutral-500 mt-1">
                    ID: {cert.id}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ✅ New component for education item (safe hooks)
function EducationItem({ edu, idx }: { edu: Education; idx: number }) {
  const progressRef = useRef(null);
  const inViewItem = useInView(progressRef, { once: true, margin: "-100px" });
  const controlsItem = useAnimation();

  useEffect(() => {
    if (inViewItem) controlsItem.start({ height: "100%" });
  }, [inViewItem, controlsItem]);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: idx * 0.2 }}
      className="mb-8 ml-6 relative"
    >
      {/* Animated progress bar */}
      <div className="absolute -left-7 top-0 w-0.5 h-full bg-violet-200 dark:bg-violet-700 rounded-full">
        <motion.div
          ref={progressRef}
          initial={{ height: 0 }}
          animate={controlsItem}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="w-full bg-violet-500 dark:bg-violet-400 rounded-full left-1"
        />
      </div>

      <div className="-ml-1">
        <h4 className="text-xl font-bold text-violet-600 dark:text-violet-400">
          {edu.institution}
        </h4>
        <p className="font-semibold text-neutral-700 dark:text-neutral-300">
          {edu.degree}
        </p>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          {edu.period}
        </p>
        <p className="mt-1 text-neutral-700 dark:text-neutral-300">
          {edu.details}
        </p>
        <div className="flex flex-wrap gap-2 mt-2">
          {edu.skills.map((skill: string, i: number) => (
            <span
              key={i}
              className="px-2 py-1 bg-violet-100 dark:bg-violet-800 text-violet-700 dark:text-violet-300 rounded-full text-xs"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
