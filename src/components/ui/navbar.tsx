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

  // Scroll detection + hide on scroll down
  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentScrollPos = window.scrollY;
          const isScrollingDown = currentScrollPos > prevScrollPos;

          setIsVisible(currentScrollPos < 100 ? true : !isScrollingDown);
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
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos]);

  // Close mobile menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const scrollToSection = useCallback((href: string) => {
    const scroll = () => {
      const section = document.querySelector(href);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveSection(href);
      }
      setIsOpen(false);
    };
    requestAnimationFrame(() => setTimeout(scroll, 100));
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed top-4 sm:left-1/2 sm:-translate-x-1/2 -right-2 sm:right-0 z-50 w-fit sm:w-full px-4 sm:px-0"
        >
          <nav
            ref={navRef}
            className="w-fit mx-auto backdrop-blur-lg bg-white/10 dark:bg-black/20 shadow-lg rounded-xl sm:rounded-full border border-white/20 dark:border-white/5 py-1 px-1 sm:px-2 sm:py-1 flex justify-between items-center"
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
                        : "text-neutral-600 dark:text-neutral-200 hover:text-primary dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/10"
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


          {/* Mobile Navigation (Hamburger Menu) */}
          <div className="sm:hidden z-100 flex items-center">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(true)}
              className="flex flex-col justify-end items-end gap-1 bg-transparent p-2 rounded-md drop-shadow-xl border border-violet-500"
              aria-label="Open navigation menu"
            >
              <div className="w-4 h-[2px] bg-primary rounded" />
              <div className="w-2 h-[2px] bg-primary rounded" />
              <div className="w-3 h-[2px] bg-primary rounded" />
            </button>

            {/* Slide-in Mobile Menu */}
            <main
              className={`absolute top-0 right-0 z-50 w-36 shadow-xl backdrop-blur-xl rounded-md py-4 px-3 transition-all duration-300 ease-in-out bg-gradient-to-br from-white via-violet-200/90 to-neutral-200/90 dark:from-neutral-950 dark:via-violet-950/90 dark:to-neutral-900/90
                transform ${
                  isOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-full opacity-0 pointer-events-none"
                }`}
              aria-hidden={!isOpen}
            >
              <div className="flex justify-between items-start">
                <div className="flex flex-col gap-2">
                  {navItems.map((item) => {
                    const isActive = activeSection === item.href;
                    return (
                      <button
                        key={item.name}
                        onClick={() => scrollToSection(item.href)}
                        className={`px-2 py-1 w-fit text-left z-50 rounded-sm sm:rounded-md text-sm font-medium transition-all duration-200 ${
                          isActive
                            ? "bg-gradient-to-br from-[#6748FF] via-[#5a3ee0] to-[#4c32c7] hover:brightness-110 text-white"
                            : "text-primary hover:text-white hover:bg-black"
                        }`}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="relative w-6 h-6 flex items-center justify-center ml-2"
                  aria-label="Close navigation menu"
                >
                  <span className="absolute w-5 h-[2px] bg-violet-500 dark:bg-white transform rotate-45" />
                  <span className="absolute w-5 h-[2px] bg-violet-500 dark:bg-white transform -rotate-45" />
                </button>
              </div>
            </main>
          </div>
                
          </nav>

        
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Navbar;
