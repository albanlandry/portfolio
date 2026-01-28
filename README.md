# Alban Landry - Portfolio Website

A modern, terminal-inspired portfolio website showcasing backend engineering and AI platform expertise. Built with Next.js 16, React 19, and Tailwind CSS 4.

![Portfolio Preview](https://img.shields.io/badge/Next.js-16.1.6-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.3-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38bdf8?style=flat-square&logo=tailwindcss)

## 🚀 Features

- **Terminal-Inspired Design**: Retro DevOps aesthetic with animated grid background and scanline effects
- **Interactive Sections**: 5 main sections with smooth transitions
  - About: Professional summary and expertise
  - Projects: Showcase of 6 major projects with metrics
  - Skills: Technical stack organized by category
  - Expertise: Engineering principles and best practices
  - Contact: Professional contact information
- **Real-time Metrics**: Simulated CPU/Memory usage display with animated progress bars
- **Smooth Animations**: 
  - Typing effect on terminal text
  - Fade-in animations with stagger delays
  - Hover effects and transitions
- **Fully Responsive**: Mobile-first design approach
- **SEO Optimized**: Metadata configured for search engines

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **Font**: [Geist Sans & Geist Mono](https://vercel.com/font)

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>
cd portfolio

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio in your browser.

## 🚀 Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── favicon.ico          # Site favicon
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main portfolio page
├── public/                  # Static assets
├── node_modules/            # Dependencies
├── package.json             # Project configuration
├── tsconfig.json            # TypeScript configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── postcss.config.mjs       # PostCSS configuration
└── README.md                # This file
```

## 🎨 Customization

### Update Personal Information

Edit the following sections in `app/page.tsx`:

1. **Header Section** (lines ~147-161): Name, title, and tagline
2. **Projects** (lines ~45-87): Add/modify your projects
3. **Skills** (lines ~89-97): Update your technical skills
4. **Contact** (lines ~407-440): Update email, GitHub, and LinkedIn links

### Update Metadata

Edit `app/layout.tsx` (lines 15-18) to update:
- Page title
- Meta description
- Other SEO metadata

### Color Theme

The default theme uses terminal green (`text-green-400`, `border-green-500`). To change colors, search and replace color classes in `app/page.tsx`.

## 🌐 Deployment

### Deploy on Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push your code to GitHub/GitLab/Bitbucket
2. Import project to [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

### Other Platforms

- **Netlify**: Supports Next.js with zero configuration
- **AWS Amplify**: Full support for Next.js SSR
- **Docker**: Use `next build` and `next start` in container

For more deployment options, check the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## 📝 Key Features Explained

### Animation System

- **Grid Animation**: Infinite moving grid background
- **Scanline Effect**: Retro CRT monitor simulation
- **Typing Effect**: Terminal-style text animation
- **Stagger Animations**: Sequential fade-in effects

### Real-time Metrics

Simulated system metrics (CPU, Memory, Status) update every 2 seconds to create a "live system" feel.

### Section Navigation

State-based navigation system allows users to switch between sections without page reload.

## 🔧 Technologies Used

| Category | Technologies |
|----------|-------------|
| **Frontend** | Next.js, React, TypeScript |
| **Styling** | Tailwind CSS, CSS-in-JS |
| **Icons** | Lucide React |
| **Fonts** | Geist Sans, Geist Mono |
| **Animations** | CSS Keyframes, React Hooks |

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Alban Landry**
- Senior Backend & AI Platform Engineer
- 6+ Years Experience | Real-time Systems • LLM Products • AWS/Docker
- Email: malbanjunior@gmail.com

---

Built with ❤️ using Next.js, React & Tailwind CSS | © 2026 Alban Landry
