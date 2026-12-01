# SkillForge Technologies — Immersive Website

Interactive digital product engineering website for **SkillForge Technologies**, built with Next.js App Router, TypeScript, Tailwind CSS, Three.js / React Three Fiber, GSAP ScrollTrigger, Lenis, Framer Motion, React Hook Form, and Zod.

## Tech Stack

- **Framework**: Next.js 15 (App Router), React 19, TypeScript (`strict: true`)
- **Styling**: Tailwind CSS v4
- **3D & Shaders**: Three.js, `@react-three/fiber`, `@react-three/drei`, `world-atlas` + `topojson-client` (Natural Earth land geometry)
- **Animation**: GSAP + ScrollTrigger, Lenis, Framer Motion
- **Forms & Validation**: React Hook Form + Zod

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` — Start the development server
- `npm run build` — Build the production bundle
- `npm run start` — Serve the production build
- `npm run lint` — Run ESLint checks

## Environment Variables (Contact Form Delivery)

The `/api/contact` route validates all fields with Zod. To enable email or webhook delivery in production, configure one of the following in `.env.local`:

```env
# Option A: Resend Email API
RESEND_API_KEY=re_xxxxxxxxxxxxx
CONTACT_TO_EMAIL=info@skillforgetechnology.app
CONTACT_FROM_EMAIL=noreply@skillforgetechnology.app

# Option B: Custom Webhook
CONTACT_WEBHOOK_URL=https://your-webhook-endpoint
```

If neither is configured, the API returns HTTP `503` and the UI honestly prompts the visitor to email `info@skillforgetechnology.app` directly.

## Placeholder Assets to Replace

- `/public/products/` — Official hardware renders & mobile/web screenshots for **Active Pulse**, **ExpenseMate**, and **Mavio**
- `/public/projects/` — Project screenshots for `/work` case studies
- `/public/images/` — Official R&D hub / team photography for `/about`
