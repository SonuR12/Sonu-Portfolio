"use client";

import React, { useMemo } from "react";

export default function Footer() {
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  return (
    <footer
      className="w-full border-t border-violet-200 dark:border-violet-800/20 pt-3 sm:py-3 px-6 bg-transparent"
    >
      <div
        className="max-w-6xl mx-auto sm:ml-4 md:ml-12 flex flex-col sm:flex-row 
                            justify-between items-center text-sm text-neutral-600 dark:text-neutral-300"
      >
        <div className="mb-3 sm:mb-0 text-center sm:text-left">
          © {currentYear} Sonu Rai — Full Stack Developer{" "}
          <br className="sm:hidden" />
          Blending functionality with beautiful UI to build seamless digital
          experiences.
        </div>
      </div>
    </footer>
  );
}
