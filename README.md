# Sanskar Pandey — Developer Portfolio

A modern, premium personal portfolio built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn or pnpm

### Installation

```bash
# 1. Navigate to the project folder
cd sanskar-portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open browser
open http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

---

## 📁 Folder Structure

```
sanskar-portfolio/
├── app/
│   ├── globals.css          # Global styles + CSS variables
│   ├── layout.tsx           # Root layout with metadata + ThemeProvider
│   └── page.tsx             # Main page — composes all sections
├── components/
│   ├── ui/
│   │   ├── BackgroundCanvas.tsx   # Animated particle canvas
│   │   ├── Footer.tsx             # Site footer
│   │   ├── Navbar.tsx             # Floating glassmorphism navbar
│   │   ├── SectionHeader.tsx      # Reusable section header
│   │   └── ThemeProvider.tsx      # next-themes wrapper
│   └── sections/
│       ├── HeroSection.tsx        # Hero with typing effect
│       ├── AboutSection.tsx       # About + skill badges
│       ├── SkillsSection.tsx      # Animated skill progress bars
│       ├── ProjectsSection.tsx    # Project grid with hover overlays
│       ├── EducationSection.tsx   # Timeline education cards
│       └── ContactSection.tsx     # Contact form + social links
├── lib/
│   ├── animations.ts        # Reusable Framer Motion variants
│   └── utils.ts             # cn() utility (clsx + tailwind-merge)
├── public/                  # Static assets (images, resume.pdf)
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs
```

---

## ✨ Features

- **Animated particle background** — WebGL-like canvas with floating nodes
- **Glassmorphism design** — frosted glass cards with backdrop blur
- **Dark / Light mode** — system-aware with smooth toggle
- **Typing effect** — rotating role strings in hero
- **Scroll-triggered animations** — every section fades in on scroll
- **Floating navbar** — hides on scroll down, reveals on scroll up
- **Responsive** — mobile-first layout, works on all screens
- **SEO optimized** — Open Graph, Twitter cards, metadata
- **Clean code** — reusable components, TypeScript strict mode

---

## 🎨 Customization

### Change Personal Info
- Update name, bio, and education in respective section files
- Update `PROJECTS` array in `ProjectsSection.tsx`
- Update social links in `ContactSection.tsx` and `Footer.tsx`

### Connect Contact Form
Replace the `handleSubmit` in `ContactSection.tsx` with your preferred service:
- [Formspree](https://formspree.io/)
- [EmailJS](https://www.emailjs.com/)
- [Resend](https://resend.com/)

### Add Resume
Place your `resume.pdf` in the `/public` folder. The hero links to `/resume.pdf` automatically.

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 14 (App Router) | React framework + SSR |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Animations |
| next-themes | Dark/light mode |
| lucide-react | Icon library |
| Canvas API | Particle background |

---

## 📄 License

MIT — feel free to use and customize for your own portfolio.
