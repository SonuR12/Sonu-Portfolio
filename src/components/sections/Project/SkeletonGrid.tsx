"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { GoArrowLeft, GoArrowRight } from "react-icons/go"

export default function ProjectSkeleton() {
  const skeletonCards = Array.from({ length: 6 }, (_, i) => i)

  return (
    <section className="py-0 px-4 bg-gradient-to-b from-white via-neutral-50/40 to-violet-50/20 dark:from-neutral-950 dark:via-neutral-900 dark:to-violet-950/20 min-h-screen">
      {/* Skeleton Title */}
      <div className="pb-5">
        <div className="h-10 md:h-12 w-48 bg-gradient-to-r from-neutral-200 to-neutral-300 dark:from-neutral-700 dark:to-neutral-600 rounded-lg animate-pulse" />
      </div>

      {/* Skeleton Grid */}
      <div className="relative w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skeletonCards.map((index) => (
            <Card
              key={index}
              className="group relative h-78 pt-0 gap-2 overflow-hidden shadow-lg rounded-xl border border-neutral-200 dark:border-neutral-800 bg-gradient-to-br from-white via-neutral-100 to-violet-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-violet-900"
            >
              {/* Skeleton Image */}
              <div className="relative w-full h-40 bg-gradient-to-br from-neutral-100 to-neutral-50 dark:from-neutral-800 dark:to-neutral-900 animate-pulse">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 bg-neutral-300 dark:bg-neutral-600 rounded animate-pulse" />
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-base flex items-center justify-between font-bold">
                  {/* Skeleton Title */}
                  <div className="h-5 bg-neutral-200 dark:bg-neutral-700 rounded w-32 animate-pulse" />

                  {/* Skeleton Avatar */}
                  <div className="w-8 h-8 bg-neutral-200 dark:bg-neutral-700 rounded-full animate-pulse" />
                </CardTitle>
              </CardHeader>

              <CardContent>
                {/* Skeleton Description */}
                <div className="space-y-2 mb-3">
                  <div className="h-3 bg-neutral-200 dark:bg-neutral-700 rounded w-full animate-pulse" />
                  <div className="h-3 bg-neutral-200 dark:bg-neutral-700 rounded w-3/4 animate-pulse" />
                  <div className="h-3 bg-neutral-200 dark:bg-neutral-700 rounded w-1/2 animate-pulse" />
                </div>

                {/* Skeleton Language Badge */}
                <div className="flex items-center gap-3 text-xs">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-neutral-300 dark:bg-neutral-600 rounded-full animate-pulse" />
                    <div className="h-3 bg-neutral-200 dark:bg-neutral-700 rounded w-16 animate-pulse" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Skeleton Pagination Controls */}
        <div className="flex items-center justify-between mt-6">
          <div className="text-center text-sm">
            <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded w-48 animate-pulse" />
          </div>

          <div className="flex gap-2 items-center">
            <Button
              disabled
              className="p-2 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 opacity-50"
              aria-label="Previous Page"
            >
              <GoArrowLeft size={22} />
            </Button>
            <div className="mx-2 text-xs">
              <div className="h-3 bg-neutral-200 dark:bg-neutral-700 rounded w-16 animate-pulse" />
            </div>
            <Button
              disabled
              className="p-2 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 opacity-50"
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
