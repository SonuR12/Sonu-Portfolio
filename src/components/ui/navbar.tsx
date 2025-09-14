"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "./theme-toggler";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#project" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [isVisible, setIsVisible] = useState(true);
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const navRef = useRef<HTMLDivElement>(null);

  // Add scroll direction detection
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      const isScrollingDown = currentScrollPos > prevScrollPos;

      // Only hide navbar after scrolling down 100px
      if (currentScrollPos < 100) {
        setIsVisible(true);
      } else {
        setIsVisible(!isScrollingDown);
      }

      setPrevScrollPos(currentScrollPos);

      // Active section detection
      for (const item of navItems) {
        const section = document.querySelector(item.href);
        if (
          section &&
          section.getBoundingClientRect().top <= 150 &&
          section.getBoundingClientRect().bottom > 150
        ) {
          setActiveSection(item.href);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos]);

  const scrollToSection = useCallback((href: string) => {
    const scroll = () => {
      const section = document.querySelector(href);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveSection(href);
      }
      setIsOpen(false);
    };

    // For sections like Projects, which load late, wait until next frame
    requestAnimationFrame(() => {
      setTimeout(scroll, 100); // Adjust delay if needed
    });
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50"
        >
          <nav
            ref={navRef}
            className="w-fit backdrop-blur-lg bg-white/10 dark:bg-black/20 rounded-full py-1 px-1 sm:px-2 shadow-lg border border-white/20 dark:border-white/5"
          >
            {/* Desktop Navigation */}
            <div className="hidden sm:flex justify-center items-center gap-2 bg-transparent">
              {navItems.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <motion.button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-primary text-white"
                        : "text-neutral-600 dark:text-neutral-300 hover:text-primary dark:hover:text-primary hover:bg-white/50 dark:hover:bg-white/10"
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.name}
                  </motion.button>
                );
              })}
              <div className="ml-2 mt-1 pl-2 border-l border-violet-200 dark:border-violet-700">
                <ThemeToggle />
              </div>
            </div>

            {/* Mobile Navigation */}
            <div className="sm:hidden">
              <button
                onClick={() => setIsOpen(true)}
                className="flex flex-col justify-end items-end gap-1 bg-transparent p-2 rounded-full"
                aria-label="Open navigation menu"
              >
                <motion.div
                  className="w-4 h-[2px] bg-primary rounded"
                  initial={false}
                  animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                />
                <motion.div
                  className="w-2 h-[2px] bg-primary rounded"
                  initial={false}
                  animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                />
                <motion.div
                  className="w-3 h-[2px] bg-primary rounded"
                  initial={false}
                  animate={
                    isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }
                  }
                />
              </button>

              {/* Mobile Menu */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-2 w-36 bg-white dark:bg-black/90 backdrop-blur-xl rounded-lg py-2 shadow-xl border border-neutral-200 dark:border-neutral-800"
                  >
                    {navItems.map((item) => {
                      const isActive = activeSection === item.href;
                      return (
                        <motion.button
                          key={item.name}
                          onClick={() => scrollToSection(item.href)}
                          className={`w-full px-4 py-2 text-left text-sm font-medium ${
                            isActive
                              ? "bg-primary text-white"
                              : "text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/10"
                          }`}
                          whileHover={{ x: 4 }}
                        >
                          {item.name}
                        </motion.button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Navbar;
