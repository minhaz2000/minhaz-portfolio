# TODO checklist

Everything still missing from the site. All text lives in `src/data/content.ts`.
A link written as `"TODO: ..."` is hidden on the site until you replace it.
Images and files appear automatically once they exist at the exact path below.

## 1. Before you share the link

- [ ] **Deploy** the site (see `DEPLOY.md`, Parts A and B)
- [ ] **`NEXT_PUBLIC_SITE_URL`** on Vercel = your real address, then redeploy (`DEPLOY.md`, Step B5)
- [ ] **Profile photo**: `public/images/profile.jpg`
      (portrait, about 4:5, at least 800 px wide; replaces the "MRM" placeholder in About)
- [ ] **CV**: `public/cv/Md-Minhazur-Rahman-Mim-CV.pdf`
      (the **Download CV** button in the hero appears once this file exists)
- [ ] **GitHub profile URL**: `content.ts` → `identity.socials` → `github`
      (the icon appears in the hero, contact section, footer and search-engine data)
- [ ] **Contact form**: Resend account + `RESEND_API_KEY` on Vercel, then redeploy (`DEPLOY.md`, Part C)

## 2. Recommended

- [ ] **Google Scholar URL**: `content.ts` → `identity.socials` → `scholar`
- [ ] **ORCID URL**: `content.ts` → `identity.socials` → `orcid`
- [ ] **HSANet code link** (optional): `content.ts` → `publications[0].links.code`
- [ ] **Nirapod demo link**: `content.ts` → project `nirapod` → `links.demo`
- [ ] **JomiGraph tags**: confirm or replace `["Temporal Graph", "Land Records"]`
- [ ] **Project cover images**: `public/images/projects/<slug>.jpg`
      (landscape 16:10, about 1600 × 1000; until then, a generated pattern is shown)
  - [ ] `ghostgpu.jpg`
  - [ ] `nirapod.jpg`
  - [ ] `jomigraph.jpg`
  - [ ] `face-verification-liveness.jpg`
  - [ ] `mixed-traffic-analytics.jpg`
  - [ ] `comparative-modeling.jpg`
  - [ ] `gesture-controlled-hologram.jpg`
  - [ ] `banglascript-compiler.jpg`
  - [ ] `pdas.jpg`
  - [ ] `hireease.jpg`
  - [ ] `vocabsmart.jpg`
- [ ] **Gallery photos**: `public/gallery/ai-hackathon-2026/`
      (the gallery teaser on the home page appears once at least one exists)
  - [ ] `presenting.jpg`: "Presenting GhostGPU to the judges"
  - [ ] `team.jpg`: "Team NeuroAccel at the Final Round"
  - [ ] `certificate.jpg`: "Final Round certificate"

## 3. Dated updates

- [ ] **After 26 Dec 2026** (International AI Builders Congress final):
  - `content.ts` → `awards` (first entry): change `result: "Finalist"` to your result, delete the `note` line
  - `content.ts` → project `nirapod` → `badge`: same result
  - check the hero stat `"4"` `"Hackathon Finals"` is still correct
- [ ] **When FedProtoLoRA is accepted**: move it from `papersUnderReview` to `publications`
      (same fields as HSANet; the BibTeX is generated automatically) and update the hero stats
- [ ] **After graduation (Dec 2026)**: final CGPA in `education` and the hero stats;
      check the experience period ("Feb 2026 – Present")
- [ ] **Keep the "Seeking" line current**: `content.ts` → `hero.seeking`

## 4. Later (optional)

- [ ] Custom domain (`DEPLOY.md`, Part E), then update `NEXT_PUBLIC_SITE_URL` and redeploy
- [ ] Verify the domain in Resend and change `CONTACT_FROM_EMAIL` to an address on your domain
- [ ] Submit `sitemap.xml` in Google Search Console (`DEPLOY.md`, Part F)
- [ ] Add photos to individual projects: `content.ts` → project → `gallery: [{ src, alt }]`

## Already done

- [x] HSANet Springer link and DOI (Paper / DOI buttons and BibTeX)
