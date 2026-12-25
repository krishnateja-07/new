<div align="center">

# 🚀 3D Developer Portfolio

**An interactive, dark-themed portfolio for a B.Tech Computer Science student**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Site-000000?style=for-the-badge&logo=vercel)](https://new-port-psi-six.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-3D-black?logo=threedotjs)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

</div>

## ✨ Features

- 🧊 **Interactive 3D hero** that responds to pointer movement
- 🗂️ **Filterable** skills and project cards
- 🎓 **Education timeline** for academics and certifications
- 📄 **Resume** download button
- 📬 **Contact form** with validation and optional email delivery via Resend

## 🛠️ Tech Stack

| Area | Tools |
|---|---|
| Framework | Next.js, React, TypeScript |
| 3D | Three.js, React Three Fiber, Drei |
| Styling and motion | Tailwind CSS, GSAP, Motion |
| Hosting | Vercel |

## ⚡ Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 📝 Customize

- Edit your details and projects in `src/config/portfolio.ts`
- Add your resume as `public/resume.pdf`

## 🔐 Environment Variables (optional)

Copy `.env.example` to `.env.local` to enable contact form emails.

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_TO_EMAIL` | Inbox that receives messages |
| `CONTACT_FROM_EMAIL` | Sender address |
| `NEXT_PUBLIC_SITE_URL` | Your live site URL |
