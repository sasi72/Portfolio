# SASIDHARAN V | Professional Portfolio

Welcome to the source code of my personal portfolio. This project is a high-performance, responsive web application designed to showcase my projects, skills, and professional journey.

Built with the latest **Next.js 15+** (App Router), **Tailwind CSS**, and **shadcn/ui**.

## 🚀 Live Demo
**View the live site:** [my-portfolio-link.com](https://your-portfolio-link.com)

## 🛠️ Tech Stack

- **Framework:** [Next.js](nextjs.org) (App Router)
- **Styling:** [Tailwind CSS](tailwindcss.com)
- **UI Components:** [shadcn/ui](ui.shadcn.com)
- **Animations:** [Framer Motion](www.framer.com)
- **Icons:** [Lucide React](lucide.dev)
- **Deployment:** [Vercel](vercel.com)
- **Type Safety:** [TypeScript](www.typescriptlang.org)

## ✨ Key Features

- **Performance Optimized:** 100/100 Lighthouse scores using Next.js Image optimization and Font bundling.
- **Dynamic Theming:** Seamless Dark/Light mode support via `next-themes`.
- **Responsive Design:** Fully fluid layouts for mobile, tablet, and desktop.
- **Animated Interactions:** Smooth scroll reveals and micro-interactions using Framer Motion.
- **Accessible UI:** Components built following WAI-ARIA patterns via Radix UI (shadcn).

## ⚙️ Local Development

### Install dependencies:

```bash
npm install
```

### Run the development server

The application runs both frontend and backend concurrently:

```bash
npm run dev
```

### Open the browser:

Navigate to `http://localhost:3000/`

## 📂 Project Structure

```
Portfolio
├── app/              # Next.js App Router (Pages, Layouts, API)
├── components/       
│   ├── ui/           # shadcn/ui primitive components
│   └── shared/       # Reusable custom components (Navbar, Footer)
├── public/           # Static assets (Images, Resume PDF)
│   ├── images/       # Static assets (Images)
├── lib/              # Utility functions and shared constants
└── styles/           # Global CSS and Tailwind configurations
```