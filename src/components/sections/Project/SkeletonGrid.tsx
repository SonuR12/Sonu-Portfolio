"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { GoArrowLeft, GoArrowRight } from "react-icons/go"

export default function SkeletonGrid() {
  const skeletonCards = Array.from({ length: 6 }, (_, i) => i)

  return (
    <section id="project" className="py-0 px-4 md:px-20">
      {/* Title */}
      <div className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-[#6748ff] via-purple-600 to-[#6748ff] dark:from-[#6748ff] dark:via-purple-400 dark:to-fuchsia-400 text-transparent bg-clip-text pb-14">
        <div className="h-10 w-48 mx-auto bg-gradient-to-r from-violet-200 to-violet-300 dark:from-violet-800 dark:to-violet-700 rounded animate-pulse" />
      </div>

      {/* Grid of repos with pagination */}
      <div className="relative w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skeletonCards.map((index) => (
            <Card
              key={index}
              className="group relative h-78 pt-0 gap-2 overflow-hidden 
              shadow-none transition-all rounded-xl border border-neutral-200 
              dark:border-neutral-800/50 
              bg-gradient-to-br from-white via-neutral-100 to-violet-50 
              dark:from-violet-950 dark:via-neutral-900 dark:to-violet-900/50"
            >
              {/* Skeleton Image */}
              <div className="relative w-full h-60 bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900 dark:to-purple-800 animate-pulse" />

              <CardHeader>
                <CardTitle className="text-base flex items-center justify-between font-bold">
                  {/* Skeleton Title */}
                  <div className="h-5 bg-gradient-to-r from-violet-200 to-purple-200 dark:from-violet-700 dark:to-purple-700 rounded w-32 animate-pulse" />
                  {/* Skeleton Avatar */}
                  <div className="w-8 h-8 bg-emerald-200 dark:bg-emerald-700 rounded-full border-2 animate-pulse" />
                </CardTitle>
              </CardHeader>

              <CardContent>
                {/* Skeleton Description */}
                <div className="space-y-2 mb-3">
                  <div className="h-3 bg-purple-200/60 dark:bg-purple-800/60 rounded w-full animate-pulse" />
                  <div className="h-3 bg-purple-200/60 dark:bg-purple-800/60 rounded w-3/4 animate-pulse" />
                  <div className="h-3 bg-purple-200/60 dark:bg-purple-800/60 rounded w-1/2 animate-pulse" />
                </div>

                {/* Skeleton Language Badge */}
                <div className="flex items-center gap-3 text-xs">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-emerald-300 dark:bg-emerald-600 rounded-full animate-pulse" />
                    <div className="h-3 bg-violet-200 dark:bg-violet-700 rounded w-16 animate-pulse" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Skeleton Pagination Controls */}
        <div className="flex items-center justify-between mt-6">
          <div className="text-center text-sm">
            <div className="h-4 bg-violet-200 dark:bg-violet-800 rounded w-48 animate-pulse" />
          </div>
          <div className="flex gap-2 items-center">
            <Button
              disabled
              className="p-2 rounded-full border border-violet-300 dark:border-violet-700 bg-white dark:bg-neutral-900 opacity-60"
              aria-label="Previous Page"
            >
              <GoArrowLeft size={22} />
            </Button>
            <div className="mx-2 text-xs">
              <div className="h-3 bg-violet-200 dark:bg-violet-700 rounded w-16 animate-pulse" />
            </div>
            <Button
              disabled
              className="p-2 rounded-full border border-violet-300 dark:border-violet-700 bg-white dark:bg-neutral-900 opacity-60"
              aria-label="Next Page"
            >
              <GoArrowRight size={22} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
