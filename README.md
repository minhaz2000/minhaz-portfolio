# Md. Minhazur Rahman Mim: Portfolio

Personal portfolio website built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion. Deployed on Vercel.

> **Putting the site online:** see [`DEPLOY.md`](DEPLOY.md).
> **What is still missing (photos, links, CV…):** see [`TODO.md`](TODO.md).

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

## Setting up the contact form (Resend)

The form works without a key, but it cannot send email until these are set.
Without them, the form shows a clear setup message in development and a polite
"please email me directly" message on the live site.

1. Create a free account at https://resend.com and go to **API Keys → Create API Key**
   (permission: *Sending access*). Copy the key (it starts with `re_`).
2. **Local:** create a file named `.env.local` in the project root (next to `package.json`):

   ```bash
   RESEND_API_KEY=re_your_key_here
   CONTACT_TO_EMAIL=mminhazur639@gmail.com
   CONTACT_FROM_EMAIL=onboarding@resend.dev
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

   Restart `npm run dev` after editing it. `.env.local` is git-ignored, so the key is never committed.
3. **Live site:** Vercel → your project → **Settings → Environment Variables**, add the same
   variables, then **redeploy**.

Note: with `onboarding@resend.dev` as the sender, Resend only delivers to the email
address of your own Resend account. Sign up with the inbox you use as `CONTACT_TO_EMAIL`,
or verify your own domain later and change `CONTACT_FROM_EMAIL`.

## Adding gallery photos

1. Put the image in `public/gallery/<event-slug>/`, e.g. `public/gallery/ai-hackathon-2026/team.jpg`.
2. List it in `galleryPhotos` in `src/data/content.ts` (set `featured: true` to show it on the home page, max 6).
3. New events go in `galleryEvents`. The event filter appears once there are photos from more than one event.

Photos whose file is missing are shown as placeholders in development and hidden on the live site.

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
