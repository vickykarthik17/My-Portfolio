<div align="center">

# Vikram Karthik Krovi | Portfolio

### Transforming Data into Actionable Insights

A premium, recruiter-focused portfolio for a **Data Analyst & Data Science enthusiast** — built to showcase projects, internships, and technical skills with a modern SaaS-quality experience.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

**[Live Demo](https://portfolio-dun-five-23.vercel.app)** · **[LinkedIn](https://linkedin.com/in/vikram-karthik-04a9212a9)** · **[GitHub](https://github.com/vickykarthik17)** · **[Resume](./public/resume-vikram-karthik-krovi.pdf)**

</div>

---

## Overview

This is a production-ready personal portfolio designed to impress recruiters, hiring managers, and ATS reviewers. It positions Vikram as an aspiring **Data Analyst**, **Python Developer**, and **Data Science** professional actively seeking entry-level opportunities.

The site features glassmorphism UI, smooth scroll animations, interactive analytics charts, dark/light mode, a working contact form, and fully responsive layouts across mobile, tablet, and desktop.

---

## Highlights

| Feature | Description |
|---------|-------------|
| **Hero** | Animated background, profile photo, typing effect, stat cards, CTAs |
| **About** | Career summary, education, strengths, specialty cards |
| **Skills** | 6 categorized skill groups with animated proficiency bars |
| **Projects** | 6 featured projects with tech stacks, metrics, and live demos |
| **Dashboard** | Interactive Recharts showcase (revenue, segmentation, forecasting) |
| **Experience** | Timeline for NAFA BARTER, Prodigy InfoTech, and AICTE internships |
| **Certifications** | IBM, Google, AWS, Accenture, NPTEL, Microsoft credentials |
| **Education** | B.Tech CSE (Data Science) timeline |
| **GitHub** | Contribution heatmap, language breakdown, top repos |
| **Resume** | ATS-optimized preview with one-click PDF download |
| **Contact** | Live form that delivers messages to inbox via FormSubmit |

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Framework** | Next.js 15, React 19, TypeScript |
| **Styling** | Tailwind CSS, glassmorphism, CSS variables |
| **UI** | Shadcn-style components, Lucide Icons, Radix UI |
| **Animation** | Framer Motion (scroll reveal, counters, loading screen) |
| **Charts** | Recharts (area, pie, bar charts) |
| **Theme** | next-themes (dark / light mode) |
| **Forms** | FormSubmit (client-side, no backend required) |
| **Deploy** | Vercel-ready |

---

## Screenshots

> Replace these with actual screenshots after deployment.

| Hero | Projects | Analytics Dashboard |
|------|----------|---------------------|
| Animated hero with profile & stats | Project cards with demos | Interactive Recharts visualizations |

| Skills | Experience | Contact |
|--------|------------|---------|
| Animated skill bars | Internship timeline | Working contact form |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/vickykarthik17/My-Portfolio.git
cd My-Portfolio
git checkout features
npm install
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### Build for production

```bash
npm run build
npm start
```

---

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout, fonts, SEO metadata
│   ├── page.tsx            # Main page (assembles all sections)
│   ├── globals.css         # Global styles, theme variables
│   ├── error.tsx           # Error boundary page
│   ├── loading.tsx         # Route loading state
│   ├── robots.ts           # SEO robots config
│   └── sitemap.ts          # SEO sitemap
├── components/
│   ├── Hero.tsx            # Hero + profile image + typing effect
│   ├── About.tsx           # About, education, strengths
│   ├── Skills.tsx          # Categorized skills with progress bars
│   ├── Projects.tsx        # Featured project cards
│   ├── AnalyticsDashboard.tsx  # Recharts showcase
│   ├── Experience.tsx      # Internship timeline
│   ├── Certifications.tsx  # Credential cards
│   ├── Education.tsx       # Academic timeline
│   ├── GitHubSection.tsx   # GitHub activity showcase
│   ├── Resume.tsx          # Resume preview + download
│   ├── Contact.tsx         # Contact form (FormSubmit)
│   ├── Nav.tsx             # Sticky navigation + theme toggle
│   ├── Footer.tsx          # Footer links
│   └── ui/                 # Reusable Shadcn-style components
├── lib/
│   ├── data.ts             # Single source of truth for all content
│   └── utils.ts            # Tailwind class merge utility
└── public/
    ├── profile.png         # Profile photo
    ├── resume-vikram-karthik-krovi.pdf
    └── favicon.svg
```

---

## Updating Content

All portfolio content lives in **`lib/data.ts`**. Edit this file to update copy without touching component code.

```ts
export const profile = {
  name: "Venkata Sai Vikram Karthik Krovi",
  email: "vkarthik560@gmail.com",
  linkedin: "https://linkedin.com/in/vikram-karthik-04a9212a9",
  github: "https://github.com/vickykarthik17",
  // ...
};
```

| Section | Variable in `data.ts` |
|---------|----------------------|
| Hero | `profile`, `heroStats` |
| About | `aboutSummary`, `aboutCards`, `careerGoals` |
| Skills | `skillCategories` |
| Projects | `projects` |
| Experience | `experience` |
| Certifications | `certifications` |
| Education | `education` |
| GitHub | `githubStats` |
| Charts | `revenueData`, `segmentData`, `forecastData` |

### Replace resume PDF

Drop your latest PDF into `public/resume-vikram-karthik-krovi.pdf`, or update `profile.resumeFile` in `data.ts`.

### Replace profile photo

Replace `public/profile.png` and keep `profile.profileImage: "/profile.png"` in `data.ts`.

---

## Contact Form Setup

The contact form uses **[FormSubmit](https://formsubmit.co)** to deliver messages to `vkarthik560@gmail.com`.

**One-time activation (required):**

1. Submit the form once (localhost or live site)
2. Check your Gmail inbox for a FormSubmit activation email
3. Click **Activate Form**

After activation, all visitor submissions arrive in your inbox. No API keys or environment variables needed.

---

## Deployment (Vercel)

This project deploys from the **`features`** branch.

1. Push to GitHub:
   ```bash
   git checkout features
   git add .
   git commit -m "Update portfolio"
   git push origin features
   ```

2. Import the repo at [vercel.com/new](https://vercel.com/new)

3. Set **Production Branch** to `features`

4. Deploy (Vercel auto-detects Next.js)

5. Update `metadataBase` in `app/layout.tsx` and URLs in `app/sitemap.ts` with your live domain

---

## Branch Strategy

| Branch | Purpose |
|--------|---------|
| `features` | All portfolio code. Deploy from here. |
| `main` | Empty placeholder branch |

---

## Performance & Accessibility

- Static page generation for fast load times
- `next/font` self-hosted fonts (no layout shift)
- `prefers-reduced-motion` respected across animations
- SEO metadata, Open Graph, Twitter cards, sitemap, and robots.txt
- Fully responsive: mobile, tablet, and desktop

---

## Author

**Venkata Sai Vikram Karthik Krovi**

Data Analyst | Data Science Enthusiast | Python Developer

Hyderabad, India

- Email: [vkarthik560@gmail.com](mailto:vkarthik560@gmail.com)
- LinkedIn: [vikram-karthik-04a9212a9](https://linkedin.com/in/vikram-karthik-04a9212a9)
- GitHub: [vickykarthik17](https://github.com/vickykarthik17)

---

<div align="center">

**Open to Data Analyst, BI, and Data Science roles.**

Built with Next.js, Tailwind CSS, and Framer Motion.

</div>
