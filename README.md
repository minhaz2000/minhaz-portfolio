# Md. Minhazur Rahman Mim: Portfolio

Personal portfolio website built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion. Deployed on Vercel.

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Editing content

**All text, links and image paths live in one file: [`src/data/content.ts`](src/data/content.ts).**
Components only read from it, so you never need to touch them to update the site.

- A value written as `"TODO: ..."` counts as "not provided yet". Links and icons with a TODO value are hidden.
- Images (profile photo, project covers, gallery) show a placeholder until the file exists in `public/`.
- The type definitions are in [`src/data/types.ts`](src/data/types.ts).

### Where files go

| What | Path |
| --- | --- |
| Profile photo | `public/images/profile.jpg` |
| CV (PDF) | `public/cv/Md-Minhazur-Rahman-Mim-CV.pdf` |
| Project covers | `public/images/projects/<slug>.jpg` |
| Gallery photos | `public/gallery/<event-slug>/<file>.jpg` (then list them in `content.ts`) |

## Environment variables

See [`.env.example`](.env.example).

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | API key for sending contact-form emails through Resend |
| `CONTACT_TO_EMAIL` | Inbox that receives contact-form messages |
| `CONTACT_FROM_EMAIL` | Sender address (`onboarding@resend.dev` until a domain is verified) |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, used for SEO, sitemap and Open Graph |

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
  app/             # routes (App Router), layout, global styles
  components/
    layout/        # navbar, footer, background
    sections/      # one component per home-page section
    ui/            # small reusable pieces (buttons, cards, pills)
  data/
    content.ts     # ALL site content
    types.ts       # content types
  lib/             # helpers and site config
public/            # images, CV, gallery
```
