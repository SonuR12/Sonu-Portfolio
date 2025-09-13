import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/ui/theme-provider"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Portfolio - Sonu Rai",
  description: "A portfolio website of SonuRai",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased transition-colors duration-500`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <div className="min-h-screen relative">
            {/* Background gradient */}
            <div className="fixed inset-0 z-0">
              <div className="absolute inset-0 bg-gradient-to-br from-white via-violet-50/30 to-neutral-50/50 dark:from-neutral-950 dark:via-violet-950/20 dark:to-neutral-900/80" />
              {/* Grid overlay */}
              <div className="absolute inset-0 opacity-20 dark:opacity-10 bg-gradient-to-b from-violet-400 var-violet-400 to-violet-400" />
              {/* <div className="absolute inset-0 opacity-20 dark:opacity-10 bg-[linear-gradient(to_right,#8b5cf6_1px,transparent_1px),linear-gradient(to_bottom,#8b5cf6_1px,transparent_1px)] bg-[size:6rem_6rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" /> */}
              {/* Floating pulse elements */}
              <div className="absolute top-20 left-10 w-72 h-72 bg-violet-400/10 dark:bg-violet-400/5 rounded-full blur-3xl animate-pulse" />
              <div
                className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/10 dark:bg-purple-400/5 rounded-full blur-3xl animate-pulse"
                style={{ animationDelay: "2s" }}
              />
            </div>

            {/* Content */}
            <div className="relative z-10">{children}</div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}

