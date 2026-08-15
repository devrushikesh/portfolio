# Developer Portfolio

A dark-first, premium portfolio for a full-stack / DevOps / AI software
developer. Built with **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
+ Framer Motion**, deployable to Vercel as a fully static site (one dynamic
route for the optional AI chat).

## Highlights

- **Design system** — near-black/white base with an electric-blue accent,
  class-based dark mode (dark default), Geist Sans/Mono, blueprint grid, and
  tasteful scroll-reveal motion that respects `prefers-reduced-motion`.
- **Hero terminal** — a scripted build-and-deploy session that types itself
  out on scroll, then falls into a live telemetry tail.
- **AI chat widget** — floating assistant that answers recruiter questions
  about the portfolio, grounded on the site's own content via your LLM key.
  Lazy-loaded so it never hurts the initial bundle.
- **SEO** — metadata, OpenGraph + Twitter cards, generated OG image
  (`/opengraph-image`), `robots.txt`, `sitemap.xml`.
- **Accessibility** — semantic HTML, skip link, keyboard-focus rings, AA
  contrast, `aria` labels throughout.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
```

## Personalize

**Everything** — copy, projects, experience, links — lives in
[`src/lib/data.ts`](src/lib/data.ts). Replace anything in `[PLACEHOLDER]`
style:

| What | Where |
| --- | --- |
| Name, role, bio, email, socials, résumé path | `src/lib/data.ts` → `profile` |
| Skill groups | `src/lib/data.ts` → `skillGroups` |
| Projects (incl. write-up + links) | `src/lib/data.ts` → `projects` |
| Work history | `src/lib/data.ts` → `experience` |
| Process steps / notes | `src/lib/data.ts` → `processSteps`, `notes` |
| Site title / description / URL | `src/lib/data.ts` → `siteConfig` |
| Résumé PDF | replace `public/resume.pdf` |

Placeholder links render as muted, inert tiles (never dead anchors), so the
site stays clean while links are still being filled in.

### Environment variables

Copy `.env.example` to `.env.local`:

- `NEXT_PUBLIC_SITE_URL` — your canonical URL (used for OG image, sitemap).
- `USER_LLM_API_KEY` / `USER_LLM_BASE_URL` / `USER_LLM_PATH` /
  `USER_LLM_MODEL` — activate the AI chat. Works with any OpenAI-compatible
  chat-completions endpoint. Leave unset and the widget shows a graceful
  "AI offline" state.

## Project structure

```
src/
  app/
    layout.tsx            # fonts, metadata, theme bootstrap, header/footer
    page.tsx              # section assembly
    globals.css           # design tokens + utilities (Tailwind v4 @theme)
    api/chat/route.ts     # LLM proxy for the chat widget (key stays server-side)
    opengraph-image.tsx   # generated OG image (next/og)
    robots.ts / sitemap.ts
  components/
    section.tsx, reveal.tsx     # shared shells + scroll animations
    hero.tsx, terminal.tsx      # hero + typing terminal
    about, skills, projects, experience, process, notes, contact
    chat-widget.tsx             # AI assistant
    icons.tsx                   # hand-drawn stroke icons (no icon library)
  lib/data.ts             # all content
```

## Deploy

Push to GitHub and import into Vercel — no special config needed. Set the
`USER_LLM_*` variables in Vercel's dashboard to enable the chat widget.
