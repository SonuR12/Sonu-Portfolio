"use client"
import Section from "@/components/sections/page"
import Navbar from "@/components/ui/navbar"

export default function Home() {
  return (
    <>
      <header className="flex justify-end sm:justify-center sticky top-2 z-[999]">
        <Navbar />
      </header>

      <main className="-mt-11 bg-gradient-to-b from-white via-violet-50/20 to-neutral-50/80 dark:from-neutral-950 dark:via-violet-950/20 dark:to-neutral-900/50">
        <Section />
      </main>

      <footer className="w-full border-t border-violet-200 dark:border-violet-800/20 mt-10 py-3 px-6 bg-gradient-to-r from-white to-violet-50 dark:from-neutral-900 dark:to-violet-950/50">
        <div className="max-w-6xl mx-auto sm:ml-4 md:ml-12 flex flex-col sm:flex-row justify-between items-center text-sm text-neutral-600 dark:text-neutral-300">
          <div className="mb-3 sm:mb-0 text-center sm:text-left">
            © {new Date().getFullYear()} Sonu Rai — Full Stack Developer <br className="sm:hidden" />
            Blending functionality with beautiful UI to build seamless digital experiences.
          </div>
        </div>
      </footer>
    </>
  )
}
