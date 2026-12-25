# 3D Developer Portfolio — B.Tech CSE Student

A futuristic, responsive 3D portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Three.js / React Three Fiber / Drei**, **Motion**, and **GSAP**.

## Features

- **Interactive 3D Hero (`src/components/hero/`)**: Procedural Three.js floating laptop with a live canvas-rendered code/telemetry screen, orbiting geometric primitives, pointer-responsive tilt, lazy viewport loading via `next/dynamic`, and an automatic lightweight **2D fallback** when WebGL is unavailable or `prefers-reduced-motion` is enabled.
- **Single-Source Configuration (`src/config/portfolio.ts`)**: All personal info, skills, projects, education timeline items, and social/demo links live in one typed config file.
- **Interactive Sections**:
  - **About Me**: Interactive 3D-tilting developer ID pass, career objective, interests, and KPI tiles.
  - **Skills**: Interactive 3D-tilt cards for **HTML5**, **CSS3**, **JavaScript**, **Python**, **C Programming**, and **Git & GitHub** with category filtering.
  - **Projects**: Filterable showcase for **StockSherpa**, **Ask Your Data**, **Community Garden Planner**, **Sipstreak**, and **Club Management System**, with bespoke previews and an interactive case-study modal when live/repo links are still placeholders.
  - **Education**: GSAP-animated vertical academic timeline.
  - **Contact**: Email copy-to-clipboard, GitHub & LinkedIn links, and a validated contact form backed by `/api/contact`.
  - **Resume**: Supports either a static `/public/resume.pdf` download or the built-in Printable / Save-as-PDF Resume Preview modal.

---

## 1. Replace Placeholders Before Deploying

Open `src/config/portfolio.ts` and replace every field marked `[PLACEHOLDER]`:

| Field | Location in `src/config/portfolio.ts` | What to enter |
| --- | --- | --- |
| `identity.name` | `portfolioConfig.identity` | Your full name |
| `identity.monogram` | `portfolioConfig.identity` | Your 2-letter initials |
| `identity.handle` | `portfolioConfig.identity` | Your `@handle` |
| `identity.locationLabel` | `portfolioConfig.identity` | Your city & state |
| `identity.hasUploadedResumePdf` | `portfolioConfig.identity` | Set `true` after placing `public/resume.pdf` |
| `contact.email` | `portfolioConfig.contact` | Your real email address |
| `contact.githubUrl` / `githubHandle` | `portfolioConfig.contact` | Your GitHub profile URL & handle |
| `contact.linkedinUrl` / `linkedinHandle` | `portfolioConfig.contact` | Your LinkedIn profile URL & handle |
| `projects[*].liveDemoUrl` | `portfolioConfig.projects` | Each project's deployed URL |
| `projects[*].githubUrl` | `portfolioConfig.projects` | Each project's GitHub repository URL |
| `projects[*].screenshotPath` | `portfolioConfig.projects` | Optional image in `public/projects/` |
| `education[*]` | `portfolioConfig.education` | College name, school name, years, and scores |

---

## 2. Local Setup

```bash
cd portfolio
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

---

## 3. Environment Variables

All environment variables are **optional** — the site and contact form validation work out of the box without them:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Optional [Resend](https://resend.com) API key to forward contact form submissions to your inbox |
| `CONTACT_TO_EMAIL` | Destination email address when `RESEND_API_KEY` is configured |
| `CONTACT_FROM_EMAIL` | Verified sender address (defaults to `Portfolio Contact <onboarding@resend.dev>`) |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL |

---

## 4. Upload to GitHub

From inside the `portfolio` folder (or your repository root):

```bash
git init
git add .
git commit -m "Initial 3D B.Tech CSE portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

---

## 5. Step-by-Step Vercel Deployment

1. Push your code to GitHub using the steps above.
2. Go to [https://vercel.com/new](https://vercel.com/new) and sign in with GitHub.
3. Click **Import** next to your repository.
4. Under **Configure Project**:
   - **Framework Preset**: `Next.js` (auto-detected).
   - **Root Directory**: If this `portfolio` folder lives inside a parent repository, click **Edit** next to Root Directory and select `portfolio`. If `portfolio/` is your repo root, leave it as `.`.
5. Expand **Environment Variables** (optional) and add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, and `NEXT_PUBLIC_SITE_URL` if using email forwarding.
6. Click **Deploy**. Vercel builds and gives you a live `https://*.vercel.app` URL.

Or deploy directly via CLI:

```bash
cd portfolio
npx vercel --prod
```
