# Muhammad Waheed — Portfolio

Editorial, light-theme portfolio positioning Muhammad as a senior full-stack
engineer (Laravel + MERN) for serious, high-value clients. Built with
Next.js 14 App Router, Tailwind, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Push this folder to a fresh GitHub repo.
2. On [vercel.com/new](https://vercel.com/new), import the repo (defaults are fine).
3. Point a custom domain at it — strongly recommended to move off `gmail.com`
   and `github.io` for the final launch.

## What you MUST change before launch

All content lives in [`lib/data.ts`](lib/data.ts).

- **`site.email`** — replace `waheedm3742@gmail.com` with `hello@yourdomain.*`.
  A gmail address on a high-end site is the single biggest trust downgrade.
- **`site.bookingUrl`** — create a [cal.com](https://cal.com) link and paste.
  Every primary CTA points here.
- **`site.availability`** — currently reads *"Currently taking one new
  engagement per month."* Keep it honest. Update when it changes.
- **`work[3]` (IsItLegit)** — I've written it as a MERN case study to back
  the positioning. Verify the stack and outcome language matches what you
  actually shipped, or swap for another MERN project.
- **`experience`** — the 2020–2022 block is framed as "early career /
  foundational years" so it reads honestly at 5+ years total. Confirm the
  dates match your real timeline.
- **Headshot.** The About section currently shows a styled `MW` monogram.
  If you have a clean, business-casual headshot (neutral background,
  decent lighting), drop it at `public/photo.jpg` and replace the inner
  `<div>` in [`components/about.tsx`](components/about.tsx) with an
  `<Image src="/photo.jpg" ... />`. If you don't have a photo worth
  shipping, leave the monogram — it looks intentional.

## Design decisions (brief)

- **Light editorial palette** — warm bone (`#F5F1EA`) + ink (`#141210`) +
  rust accent (`#A63D17`). Chosen as a deliberate departure from the
  dark/lime direction, and because paper-feel light themes read as
  studio/agency, which is the frame we want for serious buyers.
- **Fraunces** (serif, optical-sized) as display, **Inter** as body,
  **JetBrains Mono** for meta. The serif is the "high-value brand"
  signal; the mono anchors the technical credibility.
- **Problem → Solution → Impact** framing on every case study, because
  the buyer is reading to answer *"can this person handle my problem?"*
  and that structure answers it directly.
- **Skills grouped as four narrative blocks**, not a list. Lists of
  technologies are a commodity signal; narrative is a senior one.
- **Single CTA target** throughout — every primary button points to
  `bookingUrl`. Secondary is always the email fallback.
- **Testimonials omitted.** Better to ship without than to invent them.
  Add them in a dedicated component later once you have real, attributed
  quotes — I can wire that in then.
- **Subtle animation budget** — staggered hero reveal, scroll fade-in on
  sections, nothing that moves after you stop scrolling. No marquees,
  no cursor trails, no parallax.

## File structure

```
app/
  layout.tsx        Fonts, metadata, body shell
  page.tsx          Composes the single-page flow
  globals.css       Tailwind + grain + utilities
components/
  nav.tsx           Fixed nav, scroll-aware, book-call CTA
  hero.tsx          Display headline, stats strip, availability pill
  about.tsx         Impact-focused about + photo/monogram slot
  skills.tsx        Four grouped skill blocks
  work.tsx          4 case studies — Problem / Solution / Impact
  experience.tsx    5-year timeline, achievement-framed
  contact.tsx       Final CTA with direct rows
  footer.tsx        Signature, links, availability pill
  section.tsx       Section shell with § numbering
  reveal.tsx        Motion primitive for scroll-in
lib/
  data.ts           Single source of truth for all content
```

## Performance

- No images bundled. Fonts load via `next/font` (self-hosted).
- Expect Lighthouse 95+ on Vercel out of the box.
- Bundle size: Framer Motion is the only non-trivial dependency.
