# Aqsa Tabassum — Portfolio

A modern, premium Full Stack Developer portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## ✨ Features

- **Dark theme** with elegant gradients and glassmorphism
- **Framer Motion** animations with staggered reveals and smooth transitions
- **Scroll progress indicator** at the top of the page
- **Active section highlighting** in the sticky navbar
- **Fully responsive** — mobile, tablet, desktop
- **DM Serif Display** × **DM Sans** × **JetBrains Mono** type system
- **SEO optimized** with Open Graph and Twitter card metadata
- **Accessible** with proper ARIA labels and focus styles
- **Performance optimized** — minimal dependencies, CSS-first animations

---

## 🗂 Project Structure

```
src/
├── app/
│   ├── globals.css          # Design system, CSS variables, base styles
│   ├── layout.tsx           # Root layout with fonts + metadata
│   └── page.tsx             # Main page assembling all sections
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Sticky nav with active section detection
│   │   ├── Footer.tsx       # Footer with social links
│   │   └── ScrollProgress.tsx
│   ├── sections/
│   │   ├── Hero.tsx         # Landing with CTA, stats, socials
│   │   ├── About.tsx        # Developer summary + highlights
│   │   ├── Skills.tsx       # Categorized skill cards with progress bars
│   │   ├── Projects.tsx     # Featured project cards
│   │   ├── Experience.tsx   # Professional timeline
│   │   ├── Education.tsx    # Education + certifications
│   │   └── Contact.tsx      # Contact form + info
│   └── ui/
│       ├── BackgroundOrbs.tsx
│       └── Section.tsx      # Reusable section wrapper + header
└── lib/
    └── utils.ts             # cn() utility
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

---

## 🌐 Deploy to Vercel

### Option A — Vercel CLI (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts — select your project name, confirm settings
# Vercel will give you a live URL instantly
```

### Option B — GitHub + Vercel Dashboard

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Vercel auto-detects Next.js — click **Deploy**
5. Your site goes live at `https://your-project.vercel.app`

### Option C — One-click deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

---

## 🎨 Customization Guide

### Update personal info

Edit these files to replace placeholder content:

| File | What to update |
|------|----------------|
| `src/app/layout.tsx` | SEO title, description, URL |
| `src/components/sections/Hero.tsx` | Bio, stats, social links |
| `src/components/sections/About.tsx` | Summary, quick facts |
| `src/components/sections/Skills.tsx` | Skill levels |
| `src/components/sections/Projects.tsx` | Project details, links |
| `src/components/sections/Experience.tsx` | Work history |
| `src/components/sections/Education.tsx` | Degree, certs |
| `src/components/sections/Contact.tsx` | Email, social links |
| `src/components/layout/Footer.tsx` | Social links |

### Add your resume

Place your resume PDF at:
```
public/resume.pdf
```

### Update social links

Search for `https://github.com` and `https://linkedin.com` and replace with your actual profile URLs.

### Change colors

Edit CSS variables in `src/app/globals.css`:

```css
:root {
  --primary: 195 100% 60%;     /* Cyan — main accent */
  --secondary: 260 60% 65%;    /* Violet — secondary accent */
  --accent: 162 75% 55%;       /* Emerald — tertiary */
}
```

---

## 📦 Tech Stack

| Technology | Purpose |
|-----------|---------|
| Next.js 15 | React framework with App Router |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Animations |
| Lucide React | Icons |
| react-intersection-observer | Scroll-triggered animations |

---

## 📝 License

Feel free to use this as a template for your own portfolio. Attribution appreciated but not required.
