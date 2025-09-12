"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { IoClose } from "react-icons/io5"
import ReactMarkdown from "react-markdown"
import type { Repository, Contributor, RepoDetails } from "@/lib/github"

interface ProjectModalProps {
  active: Repository | null
  setActive: (repo: Repository | null) => void
  readme: string | null
  contributors: Contributor[]
  repoDetails: { [key: string]: RepoDetails }
  id: string
}

export default function ProjectModal({ active, setActive, readme, contributors, repoDetails, id }: ProjectModalProps) {
  const [showFullReadme, setShowFullReadme] = useState(false)

  if (!active) return null

  return (
    <>
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={() => setActive(null)} // close when clicking backdrop
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {active && (
          <div
            className="fixed inset-0 grid place-items-center z-50 p-4"
            onClick={() => setActive(null)} // close when clicking outside modal area
          >
            <motion.div
              layoutId={`card-${active.id}-${id}`}
              role="dialog"
              aria-modal="true"
              className="w-full max-w-2xl bg-white dark:bg-neutral-900 rounded-2xl shadow-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 relative"
              initial={{ opacity: 0, y: 18, scale: 0.995 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.985 }}
              transition={{
                // entrance uses a gentle spring for a lively feel; exit is slightly quicker and smoother
                opacity: { duration: 0.16 },
                y: { type: "spring", stiffness: 360, damping: 30 },
                scale: { type: "spring", stiffness: 260, damping: 28 },
              }}
              onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside modal
            >
              <Button
                onClick={() => setActive(null)}
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 bg-red-100 hover:bg-red-200 text-red-600 hover:text-red-600 rounded-full shadow-sm cursor-pointer"
              >
                <IoClose size={22} />
              </Button>
              <div className="p-8">
                <h2 className="text-2xl font-bold mb-3 text-neutral-900 dark:text-neutral-100">{active.name}</h2>

                {/* Meta Information */}
                <div className="flex items-center gap-3 mb-6 flex-wrap">
                  <span className="inline-block px-2.5 py-0.5 text-xs rounded-full bg-violet-100 dark:bg-violet-900 text-violet-700 dark:text-violet-300 font-semibold shadow-sm">
                    {active.language || "Unknown"}
                  </span>
                  <div className="flex items-center text-xs text-neutral-500 dark:text-neutral-400 gap-3">
                    <span className="flex items-center gap-1">
                      Created: {new Date(active.created_at).toLocaleDateString()}
                    </span>
                    <span>•</span>
                    <span>Updated: {new Date(active.updated_at).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* README / Description */}
                <div className="mb-8">
                  {readme ? (
                    <div className="relative">
                      <div
                        className={`prose prose-sm dark:prose-invert prose-neutral max-w-none overflow-hidden transition-all duration-300 ${
                          showFullReadme ? "max-h-[1000px]" : "max-h-56"
                        }`}
                      >
                        <div className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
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
                      </div>
                      {!showFullReadme && (
                        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white dark:from-neutral-900 to-transparent" />
                      )}
                      <button
                        onClick={() => setShowFullReadme(!showFullReadme)}
                        className="mt-4 text-sm text-green-600 dark:text-green-400 hover:underline w-full text-center"
                      >
                        {showFullReadme ? "Show less ▲" : "Read more ▼"}
                      </button>
                    </div>
                  ) : (
                    <p className="text-neutral-700 dark:text-neutral-300 text-sm">
                      {repoDetails[active.id]?.fullDescription || "No Description available."}
                    </p>
                  )}
                </div>

                {/* Contributors Section */}
                {contributors.length > 0 && (
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold mb-3 text-neutral-900 dark:text-neutral-100">
                      Top Contributors
                    </h3>
                    <div className="flex items-center gap-4">
                      {contributors.map((contributor) => (
                        <a
                          key={contributor.login}
                          href={contributor.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex flex-col items-center gap-2"
                        >
                          <img
                            src={contributor.avatar_url || "/placeholder.svg"}
                            alt={contributor.login}
                            className="w-10 h-10 rounded-full border-2 border-green-400/50 group-hover:border-green-400 shadow-md transition"
                          />
                          <span className="text-xs text-neutral-600 dark:text-neutral-400 group-hover:text-green-600 dark:group-hover:text-green-400">
                            {contributor.login}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Repository Stats */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      Last updated: {new Date(active.updated_at).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      Size: {(active.size / 1024).toFixed(2)} MB
                    </div>
                  </div>
                </div>

                {/* Image Section */}
                {repoDetails[active.id]?.image ? (
                  <div className="mb-8">
                    <div className="relative rounded-lg overflow-hidden shadow-lg">
                      <motion.img
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.28 }}
                        src={repoDetails[active.id].image}
                        alt={active.name}
                        className="w-full h-66 object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = "none"
                          console.error("Failed to load image:", repoDetails[active.id].image)
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/0 to-transparent" />
                    </div>
                  </div>
                ) : (
                  <div className="mb-8 relative rounded-lg overflow-hidden bg-gradient-to-br from-neutral-100 to-neutral-50 dark:from-neutral-800 dark:to-neutral-900">
                    <div className="absolute inset-0 opacity-5 bg-pattern-grid" />
                    <div className="h-48 flex items-center justify-center">
                      <div className="text-center">
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                          className="p-4"
                        >
                          <svg
                            className="w-10 h-10 mx-auto mb-3 text-neutral-400 dark:text-neutral-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.5"
                              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                          <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                            Project preview not available
                          </p>
                          <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">
                            Add an image in your README
                          </p>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <Button
                    asChild
                    variant="outline"
                    className="rounded-full hover:bg-violet-50 dark:hover:bg-violet-900/30 bg-transparent"
                  >
                    <a
                      href={active.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path
                          fillRule="evenodd"
                          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        />
                      </svg>
                      View on GitHub
                    </a>
                  </Button>
                  {active.homepage && (
                    <Button
                      asChild
                      className="rounded-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white border-none shadow-lg shadow-violet-600/20 hover:shadow-violet-600/40"
                    >
                      <a
                        href={active.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                        Live Demo
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
