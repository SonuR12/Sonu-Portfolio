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
  title: "Sonu Rai - Full Stack Developer Portfolio",
  description: "Full Stack Developer specializing in Next.js, React, and modern web technologies. View my projects, skills, and professional experience.",
  keywords: ["Sonu Rai", "Full Stack Developer", "Next.js", "React", "Portfolio", "Web Developer"],
  authors: [{ name: "Sonu Rai" }],
  creator: "Sonu Rai",
  publisher: "Sonu Rai",
  metadataBase: new URL("https://sonurai.vercel.app/"),
  alternates: {
    canonical: "https://sonurai.vercel.app",
  },
  openGraph: {
    title: "Sonu Rai - Full Stack Developer Portfolio",
    description: "Full Stack Developer specializing in Next.js, React, and modern web technologies. View my projects, skills, and professional experience.",
    url: "https://sonurai.vercel.app/",
    siteName: "Sonu Rai Portfolio",
    images: [
      {
        url: "/Images/pic1.png",
        width: 1200,
        height: 630,
        alt: "Sonu Rai Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sonu Rai - Full Stack Developer Portfolio",
    description: "Full Stack Developer specializing in Next.js, React, and modern web technologies.",
    images: ["/Images/pic1.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="google-site-verification=YWUihp-Z5n1kRh5UOL7dmMJ4dwt94oWCjwI5xDE1X0U" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased transition-colors duration-500`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
