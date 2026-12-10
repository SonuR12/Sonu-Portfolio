"use client"

import { useEffect, useId, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import {
  type Repository,
  type Contributor,
  type RepoDetails,
  fetchRepositories,
  fetchRepoDetails,
} from "@/lib/github"
import ProjectModal from "./ProjectModal"
import ProjectSkeleton from "./SkeletonGrid"
import { ChevronLeft, ChevronRight } from "lucide-react"

// Floating geometric objects
const floatingObjects = [
  { type: "circle", size: 40, top: "5%", left: "10%", color: "bg-purple-500/30", duration: 6, delay: 0 },
  { type: "square", size: 30, top: "10%", left: "60%", color: "bg-indigo-400/40", duration: 7, delay: 0.8 },
  // { type: "triangle", size: 45, top: "75%", left: "15%", color: "bg-teal-400/20", duration: 9, delay: 1.2 },
  { type: "square", size: 35, top: "90%", left: "55%", color: "bg-violet-300/20", duration: 12, delay: 0 },
  { type: "circle", size: 32, top: "20%", left: "85%", color: "bg-pink-400/25", duration: 8, delay: 1.5 },
  // { type: "triangle", size: 38, top: "60%", left: "5%", color: "bg-blue-400/30", duration: 10, delay: 0.5 },
  { type: "square", size: 28, top: "40%", left: "90%", color: "bg-yellow-400/25", duration: 7, delay: 2 },
]

// Custom projects (non-GitHub)
type CustomProject = Repository & { customImage?: string }
const githubUsername = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "SonuR12"
const featuredRepositories = new Set(
  (process.env.NEXT_PUBLIC_FEATURED_REPOS || "")
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean)
)

const customProjects: CustomProject[] = [
  {
    id: 0,
    name: "IPU Result Portal",
    description: "Access your GGSIPU examination results securely and instantly. Check your academic performance with just your credentials.",
    html_url: "https://ipuresult.vercel.app",
    homepage: "https://ipuresult.vercel.app",
    language: "Next.js",
    created_at: "2026-01-22",
    updated_at: "2026-05-25",
    size: 696,
    customImage: "/Images/ipuresult.png",
    owner: {
      login: githubUsername,
      avatar_url: `https://github.com/${githubUsername}.png`
    }
  },
   {
    id: 1,
    name: "Finance Tracker",
    description: "A personal finance tracker to manage income, expenses, and budgets. Visualize spending patterns with charts and stay on top of your financial goals.",
    html_url: "https://financetracked.vercel.app",
    homepage: "https://financetracked.vercel.app",
    language: "Next.js",
    created_at: "2026-01-01",
    updated_at: "2026-04-04",
    size: 0,
    customImage: "/Images/finance.png",
    owner: {
      login: githubUsername,
      avatar_url: `https://github.com/${githubUsername}.png`
    }
  }
]

export default function Project() {
  const [repos, setRepos] = useState<Repository[]>([])
  const [loading, setLoading] = useState(true)
  const [active, setActive] = useState<Repository | null>(null)
  const [page, setPage] = useState(0)
  const [direction, setDirection] = useState<"left" | "right" | null>(null)
  // const [totalRepoCount, setTotalRepoCount] = useState<number>(0)
  const [githubRepoCount, setGithubRepoCount] = useState<number>(0)
  const [readme, setReadme] = useState<string | null>(null)
  const [contributors, setContributors] = useState<Contributor[]>([])
  const [repoDetails, setRepoDetails] = useState<{ [key: string]: RepoDetails }>({})
  const id = useId()
  const [itemsPerPage, setItemsPerPage] = useState(6)

  useEffect(() => {
    const updateItemsPerPage = () => {
      setItemsPerPage(window.innerWidth < 640 ? 4 : 6)
    }
    updateItemsPerPage()
    window.addEventListener('resize', updateItemsPerPage)
    return () => window.removeEventListener('resize', updateItemsPerPage)
  }, [])

  useEffect(() => {
    async function loadRepos() {
      try {
        const data = await fetchRepositories(githubUsername)
        const allProjects = [...customProjects, ...data]
        // console.log("All projects:", allProjects.length, allProjects)
        setGithubRepoCount(data.length)
        // setTotalRepoCount(allProjects.length)
        setRepos(allProjects)
      } catch (err) {
        // console.error("Error loading repos:", err)
        setRepos(customProjects)
        // setTotalRepoCount(customProjects.length)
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
      
      // Add custom project details
      customProjects.forEach(project => {
        details[project.id] = {
          image: project.customImage || null,
          fullDescription: project.description
        }
      })
      
      await Promise.all(
        repos.filter(repo => !customProjects.find(cp => cp.id === repo.id)).map(async (repo) => {
          const repoDetail = await fetchRepoDetails(repo)
          details[repo.id] = repoDetail
        })
      )
      // console.log("Repo details:", details)
      setRepoDetails(details)
    }
    if (repos.length > 0) loadRepoDetails()
  }, [repos])

  if (loading) return <ProjectSkeleton />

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
    <section className="relative px-5 pt-10 overflow-hidden">
      {/* Floating Shapes */}
      {floatingObjects.map((obj, i) => {
        const isCircle = obj.type === "circle";
        const isSquare = obj.type === "square";
        const isTriangle = obj.type === "triangle";
        
        return (
          <motion.div
            key={`${obj.type}-${obj.top}-${obj.left}-${i}`}
            className={`absolute will-change-transform ${
              isCircle ? "rounded-full" : ""
            } ${obj.color}`}
            style={{
              width: isTriangle ? 0 : obj.size,
              height: isTriangle ? 0 : obj.size,
              top: obj.top,
              left: obj.left,
              ...(isTriangle && {
                borderLeft: `${obj.size/2}px solid transparent`,
                borderRight: `${obj.size/2}px solid transparent`,
                borderBottom: `${obj.size}px solid currentColor`,
                backgroundColor: "transparent",
              }),
            }}
            animate={{
              y: isCircle ? [0, -40, 0] : [0, -30, 0],
              rotate: isSquare || isTriangle ? [0, 360] : 0,
            }}
            transition={{
              y: {
                duration: obj.duration,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
                delay: obj.delay,
              },
              rotate: {
                duration: isSquare ? obj.duration * 1.3 : obj.duration * 2,
                repeat: Infinity,
                ease: "linear",
                delay: obj.delay + 1,
              },
            }}
          />
        );
      })}

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-[#6748ff] via-purple-600 to-[#6748ff] dark:from-[#6748ff] dark:via-purple-400 dark:to-fuchsia-400 text-transparent bg-clip-text pb-4 sm:pb-14 relative z-10"
      >
        My Projects
      </motion.h1>

       <div className="text-center text-sm text-neutral-600 dark:text-neutral-400 pb-5 sm:hidden">
            Total GitHub Public Repositories:{" "}
            <span className="font-semibold text-black dark:text-white">{githubRepoCount}</span>
          </div>

      {/* Modal */}
      <ProjectModal
        active={active}
        setActive={setActive}
        readme={readme}
        contributors={contributors}
        repoDetails={repoDetails}
        customProjectIds={customProjects.map(p => p.id)}
        // id={id}
      />

      {/* Projects Grid */}
      <div className="relative h-full w-full z-10">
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
            {currentRepos.map((repo) => {
              const hasImage = repoDetails[repo.id]?.image
              // console.log(`Repo ${repo.name} (${repo.id}):`, hasImage ? "Has image" : "No image", repoDetails[repo.id]?.image)
              
              return (
              <motion.div
                key={repo.id}
                layoutId={`card-${repo.id}-${id}`}
                onClick={() => setActive(repo)}
                className="cursor-pointer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card className="group relative h-78 pt-0 gap-2 overflow-hidden shadow-none rounded-xl border border-neutral-200 dark:border-neutral-800/50 bg-gradient-to-br from-white via-neutral-100 to-violet-50 dark:from-violet-950 dark:via-neutral-900 dark:to-violet-900/50 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/30">
                  {repoDetails[repo.id]?.image ? (
                    <div className="relative w-full h-60 overflow-hidden">
                      <motion.img
                        src={repoDetails[repo.id]?.image ?? ""}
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
                      <span className="flex items-center gap-2">
                        {repo.name}
                        {featuredRepositories.has(repo.name) && (
                          <span className="rounded-full bg-violet-100 px-2 py-0.5 text-xs font-semibold text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
                            Featured
                          </span>
                        )}
                      </span>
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
            )})}
          </motion.div>
        </AnimatePresence>

        {/* Pagination */}
        <div className="flex items-center justify-center sm:justify-between mt-6 z-10 relative">
          <div className="text-center text-sm text-neutral-600 dark:text-neutral-400 hidden sm:inline">
            Total GitHub Public Repositories:{" "}
            <span className="font-semibold text-black dark:text-white">{githubRepoCount}</span>
          </div>
          {totalPages > 1 && (
            <div className="flex gap-2 items-center">
              <span className="mx-2 text-sm text-neutral-500 dark:text-neutral-400">
                Page {page + 1} of {totalPages}
              </span>
              {page > 0 && (
                <Button
                  className="p-2 rounded-full cursor-pointer border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-violet-950/50 hover:bg-neutral-100 dark:hover:bg-violet-900/50 text-neutral-700 dark:text-neutral-300 transition"
                  onClick={handlePrev}
                  aria-label="Previous Page"
                >
                  <ChevronLeft size={22} />
                </Button>
              )}
              {page < totalPages - 1 && (
                <Button
                  className="p-2 rounded-full cursor-pointer border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-violet-950/50 hover:bg-neutral-100 dark:hover:bg-violet-900/50 text-neutral-700 dark:text-neutral-300 transition"
                  onClick={handleNext}
                  aria-label="Next Page"
                >
                  <ChevronRight size={22} />
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
