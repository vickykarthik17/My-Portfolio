# Vikram Karthik Krovi — Portfolio

A personal portfolio site built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Design concept

The site is built around the idea of a data pipeline: the hero section features an animated
"Raw Data → Clean → Model → Insight" flow diagram, echoing the actual ETL and automation work
described in the experience section. Section labels use mono-font tags (`// 01`, `// 02`, etc.)
rather than decorative numbered circles, since the experience timeline genuinely is sequential.

Color palette: near-black ink background, a signal-teal accent (`#7DD3C0`) used for data points
and active states, and a warm amber (`#F2A65A`) used sparingly for metrics/highlights.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project structure

```
app/
  layout.tsx        Root layout, fonts, metadata/SEO
  page.tsx           Assembles all sections
  globals.css         Global styles, custom utilities
components/
  LoadingScreen.tsx   Initial loading animation
  ScrollProgress.tsx  Top scroll progress bar
  Nav.tsx             Sticky nav with active-section highlighting
  Hero.tsx            Hero section + animated pipeline visual + typewriter
  About.tsx           Background summary, education, leadership
  SectionHeading.tsx  Shared section heading component
  Skills.tsx          Grouped technical skill tags
  Experience.tsx      Internship timeline
  Projects.tsx        Project cards grid
  Certifications.tsx  Certification cards
  Contact.tsx          Contact CTA section
  Footer.tsx          Footer
lib/
  data.ts             All resume content — single source of truth
public/
  resume-vikram-karthik-krovi.pdf   Downloadable resume (replace as needed)
```

## Updating content

All text content (experience, projects, skills, certifications) lives in `lib/data.ts`.
Edit that file to update copy without touching any component code.

## Replacing the resume PDF

Replace `public/resume-vikram-karthik-krovi.pdf` with your latest resume. Keep the same
filename, or update the `resumeFile` path in `lib/data.ts`.

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — no extra configuration needed.
4. Click Deploy.

Alternatively, using the Vercel CLI:

```bash
npm install -g vercel
vercel
```

## Notes

- Fonts (Space Grotesk, Inter, JetBrains Mono) load via `next/font/google` and are
  self-hosted at build time — no runtime calls to Google Fonts, and no layout shift.
- All animations respect `prefers-reduced-motion`.
- Update `linkedin`, `github`, and `email` fields in `lib/data.ts` if any of your
  contact details change.
