# Gowtham Futuristic Portfolio (Next.js 14)

A premium, futuristic personal portfolio built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build / production

```bash
npm run build
npm run start
```

## Deploy free on Vercel

1. Push this repository to GitHub.
2. Import the repo in Vercel.
3. Framework preset: **Next.js**.
4. Deploy (no env vars required).

## SEO

- App Router metadata configured in `app/layout.tsx` and page-level pages.
- `app/sitemap.ts` and `app/robots.ts` included.
- `next-sitemap` configured via `next-sitemap.config.js` (runs in `postbuild`).

## Customize content

- Edit profile hero/about text in:
  - `app/page.tsx`
  - `app/about/page.tsx`
- Edit project list and case-study content in:
  - `lib/projects.ts`
- Update social/contact links in:
  - `app/contact/page.tsx`

## Key features

- Canvas particle animated background with reduced-motion support.
- Animated page transitions + section reveal effects.
- Hover tilt glow cards and micro-interactions.
- Filterable projects with dynamic case-study routes.
- `/resume` route returns a downloadable placeholder PDF.
