"use client"

import { useEffect, useId, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { GoArrowLeft, GoArrowRight } from "react-icons/go"
import {
  type Repository,
  type Contributor,
  type RepoDetails,
  fetchRepositories,
  fetchRepoDetails,
} from "@/lib/github"
import ProjectModal from "./ProjectModal"
import ProjectSkeleton from "./SkeletonGrid"

export default function Project() {
  const [repos, setRepos] = useState<Repository[]>([])
  const [loading, setLoading] = useState(true)
  const [active, setActive] = useState<Repository | null>(null)
  const [page, setPage] = useState(0)
  const [direction, setDirection] = useState<"left" | "right" | null>(null)
  const [totalRepoCount, setTotalRepoCount] = useState<number>(0)
  const [readme, setReadme] = useState<string | null>(null)
  const [contributors, setContributors] = useState<Contributor[]>([])
  const [repoDetails, setRepoDetails] = useState<{ [key: string]: RepoDetails }>({})
  const id = useId()

  const itemsPerPage = 6

  useEffect(() => {
    async function loadRepos() {
      try {
        const data = await fetchRepositories("SonuR12")
        setTotalRepoCount(data.length)
        setRepos(data)
      } catch (err) {
        console.error("Error loading repos:", err)
      } finally {
        setLoading(false)
      }
    }
    loadRepos()
  }, [])

  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "auto"
  }, [active])

  useEffect(() => {
    async function loadRepoDetails() {
      const details: { [key: string]: RepoDetails } = {}

      await Promise.all(
        repos.map(async (repo) => {
          const repoDetail = await fetchRepoDetails(repo)
          details[repo.id] = repoDetail
        })
      )

      setRepoDetails(details)
    }

    if (repos.length > 0) {
      loadRepoDetails()
    }
  }, [repos])

  if (loading) {
    return <ProjectSkeleton />
  }

  const totalPages = Math.ceil(repos.length / itemsPerPage)
  const startIndex = page * itemsPerPage
  const currentRepos = repos.slice(startIndex, startIndex + itemsPerPage)

  const handlePrev = () => {
    setDirection("left")
    setPage((p) => Math.max(p - 1, 0))
  }

  const handleNext = () => {
    setDirection("right")
    setPage((p) => Math.min(p + 1, totalPages - 1))
  }

  return (
    <section id="project" className="py-0 px-4 md:px-20 pt-10">
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-[#6748ff] via-purple-600 to-[#6748ff] dark:from-[#6748ff] dark:via-purple-400 dark:to-fuchsia-400 text-transparent bg-clip-text pb-14"
      >
        My Projects
      
      </motion.h1>

      {/* Modal */}
      <ProjectModal
        active={active}
        setActive={setActive}
        readme={readme}
        contributors={contributors}
        repoDetails={repoDetails}
        id={id}
      />

      {/* Grid of repos with pagination */}
      <div className="relative w-full ">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{
              x: direction === "right" ? 300 : direction === "left" ? -300 : 0,
              opacity: 0,
            }}
            animate={{ x: 0, opacity: 1 }}
            exit={{
              x: direction === "right" ? -300 : direction === "left" ? 300 : 0,
              opacity: 0,
            }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {currentRepos.map((repo) => (
              <motion.div
                key={repo.id}
                layoutId={`card-${repo.id}-${id}`}
                onClick={() => setActive(repo)}
                className="cursor-pointer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card
                  className="group relative h-78 pt-0 gap-2 overflow-hidden 
                  shadow-none transition-all rounded-xl border border-neutral-200 
                  dark:border-neutral-800/50 
                  bg-gradient-to-br from-white via-neutral-100 to-violet-50 
                  dark:from-violet-950 dark:via-neutral-900 dark:to-violet-900/50 
                  hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/30"
                >
                  {/* Project Image */}
                  {repoDetails[repo.id]?.image ? (
                    <div className="relative w-full h-60 overflow-hidden">
                      <motion.img
                        src={repoDetails[repo.id].image}
                        alt={repo.name}
                        className="w-full h-full object-cover"
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        onError={(e) => {
                          e.currentTarget.parentElement!.style.display = "none"
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/0 to-transparent " />
                    </div>
                  ) : (
                    <div className="relative w-full h-40 bg-gradient-to-br from-neutral-100 to-neutral-50 dark:from-violet-950/50 dark:to-neutral-900 flex items-center justify-center">
                      <div className="text-center">
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                          className="p-4"
                        >
                          <svg
                            className="w-7 h-7 mx-auto mb-3 text-neutral-400 dark:text-neutral-600"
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
                          <p className="text-sm text-neutral-400 dark:text-neutral-500 mt-1">
                            Add an image in your README
                          </p>
                        </motion.div>
                      </div>
                    </div>
                  )}

                  <CardHeader>
                    <CardTitle className="text-base flex items-center justify-between font-bold group-hover:text-violet-600 dark:text-neutral-200 dark:group-hover:text-violet-400 transition">
                      {repo.name}
                      <div>
                        <img
                          src={repo.owner?.avatar_url || "/placeholder.svg"}
                          alt="Owner avatar"
                          className="w-8 h-8 rounded-full border-2 border-violet-400 shadow"
                        />
                      </div>
                    </CardTitle>
                  </CardHeader>

                  <CardContent>
                    <p className="text-sm text-neutral-700 dark:text-neutral-300 line-clamp-3 mb-3">
                      {repo.description || "No About available."}
                    </p>

                    <div className="flex items-center gap-3 text-xs">
                      {repo.language && (
                        <span className="inline-flex items-center gap-1">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              repo.language === "TypeScript"
                                ? "bg-blue-500"
                                : repo.language === "JavaScript"
                                ? "bg-yellow-400"
                                : repo.language === "C++"
                                ? "bg-purple-500"
                                : "bg-green-500"
                            }`}
                          ></span>
                          {repo.language}
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination Controls */}
        <div className="flex items-center justify-between mt-6">
          <div className="text-center text-sm text-neutral-600 dark:text-neutral-400">
            Total GitHub Repositories:{" "}
            <span className="font-semibold text-black dark:text-white">
              {totalRepoCount}
            </span>
          </div>
          {totalPages > 1 && (
            <div className="flex gap-2 items-center">
              {page > 0 && (
                <Button
                  className="p-2 rounded-full cursor-pointer border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-violet-950/50 hover:bg-neutral-100 dark:hover:bg-violet-900/50 text-neutral-700 dark:text-neutral-300 transition"
                  onClick={handlePrev}
                  aria-label="Previous Page"
                >
                  <GoArrowLeft size={22} />
                </Button>
              )}
              <span className="mx-2 text-sm text-neutral-500 dark:text-neutral-400">
                Page {page + 1} of {totalPages}
              </span>
              {page < totalPages - 1 && (
                <Button
                  className="p-2 rounded-full cursor-pointer border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-violet-950/50 hover:bg-neutral-100 dark:hover:bg-violet-900/50 text-neutral-700 dark:text-neutral-300 transition"
                  onClick={handleNext}
                  aria-label="Next Page"
                >
                  <GoArrowRight size={22} />
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
