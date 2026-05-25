"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { IoClose } from "react-icons/io5";
import ReactMarkdown from "react-markdown";
import type { Repository, Contributor, RepoDetails } from "@/lib/github";

interface ProjectModalProps {
  active: Repository | null;
  setActive: (repo: Repository | null) => void;
  readme: string | null;
  contributors: Contributor[];
  repoDetails: { [key: string]: RepoDetails };
  customProjectIds?: number[];
}

export default function ProjectModal({
  active,
  setActive,
  readme,
  contributors,
  repoDetails,
  customProjectIds = [],
}: ProjectModalProps) {
  const [showFullReadme, setShowFullReadme] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  // Prevent scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "auto";
  }, [active]);

  // Close modal on outside click
  const handleClickOutside = (e: MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      setActive(null);
    }
  };

  useEffect(() => {
    if (active) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [active]);

  if (!active) return null;

  const imageUrl = repoDetails[active.id]?.image;

  return (
    <AnimatePresence>
      {active && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Centered Modal Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 grid place-items-center p-4"
          >
            <div
              ref={modalRef}
              className="bg-white dark:bg-violet-800/40 dark:backdrop-blur-md rounded-2xl shadow-xl overflow-y-auto max-h-[90vh] w-full sm:max-w-2xl relative p-3 sm:p-6 border border-neutral-200 dark:border-neutral-800"
            >
              {/* Close Button */}
              <Button
                onClick={() => setActive(null)}
                variant="ghost"
                size="icon"
                className="absolute top-0 right-0 bg-white cursor-pointer 
             dark:bg-violet-800 hover:bg-neutral-100 dark:hover:bg-violet-900 
             text-violet-600 dark:text-white 
             rounded-none rounded-bl-lg shadow-sm"
              >
                <IoClose size={24} />
              </Button>

              {/* Project Image */}
              {imageUrl ? (
                <motion.img
                  src={imageUrl}
                  alt={active.name}
                  className="w-full max-h-72 object-cover rounded-lg mb-4 shadow-md"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
              ) : (
                <div className="w-full h-60 bg-gray-100 dark:bg-gray-800 flex items-center justify-center rounded-lg mb-4">
                  <span className="text-gray-400">No image available</span>
                </div>
              )}

              {/* Project Name */}
              <h2 className="text-2xl font-bold mb-2">{active.name}</h2>

              {/* Meta info */}
              <div className="flex flex-wrap items-center gap-3 mb-4 text-sm text-neutral-600 dark:text-neutral-300">
                {active.language && (
                  <span className="px-2.5 py-0.5 bg-violet-100 dark:bg-violet-900 text-violet-700 dark:text-violet-300 rounded-full font-semibold">
                    {active.language}
                  </span>
                )}
                <span>
                  Created: {new Date(active.created_at).toLocaleDateString()} •
                  Updated: {new Date(active.updated_at).toLocaleDateString()}
                </span>
              </div>

              {/* README / Description */}
              <div className="mb-4 prose prose-sm dark:prose-invert max-w-none overflow-hidden transition-all duration-300 relative">
                {readme ? (
                  <>
                    <div
                      className={`overflow-hidden ${
                        showFullReadme ? "max-h-[1000px]" : "max-h-56"
                      }`}
                    >
                      <ReactMarkdown
                        components={{
                          a: ({ children, href }) => (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-violet-600 dark:text-violet-400 hover:underline"
                            >
                              {children}
                            </a>
                          ),
                        }}
                      >
                        {readme}
                      </ReactMarkdown>
                    </div>
                    {!showFullReadme && (
                      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white dark:from-primary/30 to-transparent" />
                    )}
                    <button
                      onClick={() => setShowFullReadme(!showFullReadme)}
                      className="mt-2 text-sm text-emerald-600 dark:text-emerald-400 hover:underline w-full text-center"
                    >
                      {showFullReadme ? "Show less ▲" : "Read more ▼"}
                    </button>
                  </>
                ) : (
                  <p>
                    {repoDetails[active.id]?.fullDescription ||
                      "No description available."}
                  </p>
                )}
              </div>

              {/* Repository Stats */}
              <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-neutral-600 dark:text-neutral-300">
                <div>
                  Last updated:{" "}
                  {new Date(active.updated_at).toLocaleDateString()}
                </div>
                <div>Size: {(active.size / 1024).toFixed(2)} MB</div>
              </div>

              {/* Contributors */}
              {contributors.length > 0 && (
                <div className="mb-4">
                  <h3 className="font-semibold mb-2">Top Contributors</h3>
                  <div className="flex gap-3 flex-wrap">
                    {contributors.map((c) => (
                      <a
                        key={c.login}
                        href={c.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col items-center gap-1"
                      >
                        <img
                          src={c.avatar_url}
                          alt={c.login}
                          className="w-10 h-10 rounded-full"
                        />
                        <span className="text-xs">{c.login}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4 mt-4">
                {!customProjectIds.includes(active.id) && (
                  <Button asChild variant="outline">
                    <a
                      href={active.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View on GitHub
                    </a>
                  </Button>
                )}
                {active.homepage && (
                  <Button asChild>
                    <a
                      href={active.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white"
                    >
                      Live Demo
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
