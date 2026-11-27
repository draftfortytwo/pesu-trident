# PESU Trident 2027

Website for **PESU TRIDENT 2027**, the International Conference on Trustworthy, Resilient, Intelligent Digital Ecosystems and Networked Technologies, hosted by PES University (C-ISFCR and C-IoT), Bengaluru.

Built with Next.js (App Router), React and GSAP. Designed by draft42.

## Editing content

Almost everything you'd want to change lives in **`content/site.ts`**:

- conference name, dates and venue
- the four tracks (chairs, co-chairs, topics)
- the important-dates timeline (`milestones`)
- the four submission steps
- keynote speakers (replace `null` with `{ name, role, photo }`; put photos in `public/img/`)
- contact email and phone (shown in the footer once set)
- the "coming soon" text for pages that aren't built yet

The "Next · in N days" pill on the timeline and the countdown in the call-to-action panel are worked out from the dates on each visitor's device, so they update on their own.

Images and logos are in `public/img/`.

## Structure

```
app/
  layout.tsx            header, footer, fonts, page metadata
  page.tsx              home page (lists the sections in order)
  [slug]/page.tsx       "coming soon" pages for the menu items
  tracks/[id]/page.tsx  one page per track (/tracks/01 … /tracks/04)
  globals.css           all styles
components/
  Header.tsx, Footer.tsx
  sections/             one file per home-page section
lib/
  gsap.ts               GSAP setup and shared reveal animation
  lattice.ts            the living PES-star lattice
content/site.ts         all text and data
```

Animations respect the visitor's "reduce motion" setting.

## Running locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Deploying

The site deploys on Vercel. Import the GitHub repository in Vercel once ("Add New → Project"); no settings need changing. After that, every push to `main` publishes the site, and every other branch or pull request gets its own preview link.
