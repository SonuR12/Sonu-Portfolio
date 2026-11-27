import type React from "react"
import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/ui/theme-provider"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Sonu Rai | Full Stack Developer",
  description: "Sonu Rai - Full Stack Developer specializing in Next.js, React, and modern web technologies. Explore Sonu's projects, skills, and professional experience.",
  applicationName: "Sonu Rai",
  keywords: [
    "Sonu Rai", "Sonu Rai Developer", "Sonu Rai Portfolio", "Sonu Rai Full Stack",
    "Sonu Rai Web Developer", "Sonu Rai Software Engineer",
    "Sonu", "Sonu Portfolio", "Sonu Developer", "Sonu Full Stack",
    "Full Stack Developer", "Next.js Developer", "React Developer", "Web Developer",
    "JavaScript Developer", "TypeScript Developer", "Frontend Developer", "Backend Developer",
    "Portfolio", "Web Development", "Software Engineer", "Programmer"
  ],
  authors: [{ name: "Sonu Rai" }],
  creator: "Sonu Rai",
  publisher: "Sonu Rai",
  metadataBase: new URL("https://sonurai.vercel.app"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/logo.png",
  },
  manifest: "/manifest.json",
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  openGraph: {
    title: "Sonu Rai | Full Stack Developer",
    description: "Sonu Rai - Full Stack Developer specializing in Next.js, React, and modern web technologies. Explore Sonu's projects and professional experience.",
    url: "https://sonurai.vercel.app",
    siteName: "Sonu Rai",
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
    title: "Sonu Rai | Full Stack Developer",
    description: "Sonu Rai - Full Stack Developer specializing in Next.js, React, and modern web technologies.",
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
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Sonu Rai",
    "givenName": "Sonu",
    "familyName": "Rai",
    "alternateName": ["Sonu", "SonuR12"],
    "url": "https://sonurai.vercel.app",
    "jobTitle": "Full Stack Developer",
    "description": "Sonu Rai is a Full Stack Developer specializing in Next.js, React, and modern web technologies",
    "knowsAbout": ["Next.js", "React", "TypeScript", "JavaScript", "Full Stack Development", "Web Development"],
    "sameAs": [
      "https://github.com/SonuR12",
      "https://www.linkedin.com/in/sonu-rai-r12/",
      "https://sonurai.vercel.app"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Sonu Rai",
    "alternateName": "Sonu Portfolio",
    "url": "https://sonurai.vercel.app",
    "description": "Portfolio website of Sonu Rai, Full Stack Developer",
    "publisher": { "@type": "Person", "name": "Sonu Rai" }
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Anti-flash: apply saved theme before first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=document.documentElement;if(t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme:dark)').matches)){d.classList.add('dark');d.style.colorScheme='dark';}else{d.classList.remove('dark');d.style.colorScheme='light';}}catch(e){}})();`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      </head>
      <body className={`${inter.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
