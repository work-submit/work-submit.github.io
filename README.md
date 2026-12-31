# OpticAI Lab Homepage

Homepage of the OpticAI Lab at Shanghai Jiao Tong University (<https://xiaoyunyuan.net>).

Rebuilt from the original hand-written static HTML/Bulma site into a component-based
**Astro** site with static output. The look and content are intentionally kept as
before; the code is now shared, documented and mobile-friendly.

## Requirements

- Node.js **>= 22.23.4** (Node 24 LTS recommended; Astro 7 does not run on older 22.x)
- npm

## Commands

```bash
npm install        # first time only
npm run dev        # local dev server at http://localhost:4321
npm run build      # static production build into dist/
npm run preview    # preview the production build
npm run redirects  # regenerate legacy URL redirect pages under public/
```

Legacy redirect pages are generated once by `npm run redirects` and committed under
`public/`, so the build step on its own produces a complete `dist/`. Re-run
`npm run redirects` only after adding or renaming a project page. All pages are
pre-rendered to static HTML; there is no server-side runtime.

## Structure

```text
astro.config.mjs          Astro config (static output, site = https://xiaoyunyuan.net)
scripts/make-redirects.mjs  Writes meta-refresh redirect pages for old URLs
public/                   Copied verbatim into dist/
  CNAME                   Custom domain (xiaoyunyuan.net)
  static/images/          Logo, PI headshot
  projects/<Name>_fig/, *_video/  Figures and videos referenced by project pages
  paper/                  Downloadable paper PDFs
  Gallery/, graphics/     Gallery photos and other images
  projects/*.html, about.html, team.html, gallery.html  Legacy-URL redirect pages
src/
  data/projects.ts        Research directions, all project cards, project-page routes,
                          legacy ?project= aliases
  data/featured.ts        Homepage "featured results" carousel items
  layouts/LabLayout.astro Shared <head>, navbar (with mobile toggle), footer
  components/ProjectCard.astro, FeaturedCarousel.astro
  pages/index.astro       Homepage (hero, featured carousel, directions/projects, news)
  pages/about.astro       About page
  pages/team.astro        Team page
  pages/gallery.astro     Gallery page
  pages/404.astro
  pages/projects/[slug].astro  All individual project detail pages
  fragments/*.html        Body markup for each project page (one file per project)
  fragments/about-body.html, team-body.html  Body markup for About / Team
  scripts/featured.ts, gallery.ts  Carousel / lightbox behaviour
  styles/lab.css          Single stylesheet: base/home/project/content styles; imports
                          styles/vendor/bulma.css (tree-shaken Bulma) and styles/icons.css
                          (inline SVG icon masks, no webfont/JS icon bundle)
  styles/vendor/bulma.css Pruned Bulma subset (only classes used by the site)
  styles/icons.css        FontAwesome/Academicons icons as CSS mask data-URIs
```

## Editing content

- **Homepage / project cards / news**: edit `src/data/projects.ts` and `src/data/featured.ts`.
- **Project detail page**: edit the matching `src/fragments/<Name>.html`. Assets are
  referenced with root-relative paths, e.g. `/projects/PAGS_fig/teaser.webp`.
  A project gets its own page when it is listed in `projectPages` in `src/data/projects.ts`
  (route `/projects/<slug>/`); slug names are lowercase.
- **About / Team**: edit `src/fragments/about-body.html` / `team-body.html`; their
  styles are part of `src/styles/lab.css`.
- **Images / PDFs**: add them under `public/...` and reference them as `/...`.

## Old URLs

All previous links keep working:

- `/index.html?project=<name>` → rewritten client-side to `/projects/<slug>/`
  (aliases such as `BrainPACT`, `Gigapixel`, `Beyond-Fusion`, `ii-2606-06856` are mapped
  in `legacyProjectRoutes` in `src/data/projects.ts`).
- `/projects/PAGS.html`, `/projects/SkinSight.html`, … → static redirect pages that
  map to `/projects/<slug>/`.
- `/about.html`, `/team.html`, `/gallery.html` → `/about/`, `/team/`, `/gallery/`.
- `/projects/CS0502.html` and `?project=cs0502` → external course site.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs `npm ci` +
`npm run build` on Node 24 and publishes `dist/` (including `CNAME`) through GitHub
Pages. In the repository settings, **Pages → Build and deployment → Source** must be
set to **GitHub Actions** once. The site is fully static; do not upload `src/`,
`node_modules/` or `scripts/` to the web root.
