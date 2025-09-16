# 🌐 Sonu Portfolio

A modern **personal portfolio website** built with **Next.js**, **TailwindCSS**, and **shadcn/ui**, showcasing projects, skills, and professional experience.  
This portfolio is designed to be fast, responsive, and elegant, giving visitors an engaging view of your work and background.  

---

🌍 **Live Demo:** [https://portfolio-sonu-rai.vercel.app](https://portfolio-sonu-rai.vercel.app)


---

## ✨ Features  

- 🚀 **Built with Next.js** – for optimized performance and routing.  
- 🎨 **TailwindCSS** – responsive, utility-first styling.  
- 🖼️ **shadcn/ui** – elegant pre-styled components.  
- 📂 **Dynamic Projects Section** – fetches repositories from GitHub.  
- 🌑 **Dark Mode Support** – seamless light/dark theme switching.  
- 📱 **Fully Responsive** – works across all devices.  

---

## 📸 Screenshot  

![Portfolio Screenshot](https://github.com/SonuR12/Portfolio/blob/main/public/Images/pic1.png)

---


## 📂 Folder Structure  

```bash


Portfolio/
├── public/                  # Static assets (images, icons, favicons, etc.)
│   ├── avatar.png
│   ├── favicon.ico
│   └── assets/
│
├── src/
│   ├── app/                 # App Router (Next.js 13+)
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Home page (Hero + About)
│   │   ├── about/           # About section/page
│   │   │   └── page.tsx
│   │   ├── skills/          # Skills section/page
│   │   │   └── page.tsx
│   │   ├── projects/        # Projects section/page
│   │   │   └── page.tsx
│   │   └── contact/         # Contact section/page
│   │       └── page.tsx
│   │
│   ├── components/          # Reusable UI components
│   │   ├── ui/              # shadcn/ui components
│   │   ├── sections/        # Section components (Hero, About, Skills, etc.)
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── ThemeToggle.tsx
│   │   └── ProjectCard.tsx
│   │
│   ├── lib/                 # Utility functions
│   │   ├── github.ts        # Fetch repos from GitHub API
│   │   └── utils.ts         # Helpers (class merging, constants, etc.)
│   │
│   ├── hooks/               # Custom React hooks
│   │   └── useTheme.ts
│   │
│   └── styles/              # Global styles
│       └── globals.css
│
├── .env.local               # Environment variables (GitHub API token, etc.)
├── .gitignore
├── next.config.js           # Next.js configuration
├── tailwind.config.js       # TailwindCSS configuration
├── postcss.config.js
├── tsconfig.json            # TypeScript configuration
├── package.json
└── README.md

```
---

## 🔧 Setup & Installation

```bash
# Clone the repository
git clone https://github.com/SonuR12/Portfolio.git

# Navigate into the project
cd Portfolio

# Install dependencies
npm install

# Run the development server
npm run dev

```


