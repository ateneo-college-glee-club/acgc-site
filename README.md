# Ateneo de Manila College Glee Club — Official Website

> 🎉 **Production v1 is live!** The first production release of the ACGC site is complete.

Designed and built by [@DyloreAquino](https://github.com/DyloreAquino) 👏

The official website of the **Ateneo de Manila College Glee Club (ACGC)** — the oldest university choir in the Philippines. The site presents the club's history, its conductors, its performances, and how to book the choir, with all content editable through a CMS admin panel at `/admin`.

## Pages

| Page | Route | Description |
| --- | --- | --- |
| Home | `/` | Season, introduction, mission & vision, current conductor, and social links |
| History | `/history/` | The club's conductors through the years, with their notable works |
| Performances | `/performances/` | Major works and events, with photos and video links |
| Book Us | `/book-us/` | How to book the choir, available packages, and contact details |
| Content Manager | `/admin/` | Decap CMS admin panel (login required) |

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | [Astro](https://astro.build) (static site generation) |
| Styling | [Tailwind CSS](https://tailwindcss.com) v4 |
| Language | TypeScript |
| CMS | [Decap CMS](https://decapcms.org) — git-based, content lives in Markdown files |
| CMS backend | GitHub backend with GitHub OAuth |
| Hosting | [Netlify](https://www.netlify.com) |
| Components | Astro components + shadcn-style UI primitives (`src/components/ui/`) |
| Extras | Splide (carousels/slideshows), astro-icon / Iconify (Lucide + Simple Icons) |

There is **no traditional database**: content is stored as Markdown files with YAML frontmatter under `src/content/`, validated at build time by Astro content-collections schemas.

## Getting Started

You need [Node.js](https://nodejs.org) **>= 22.23.4** (see `engines` in `package.json`).

```sh
npm install
npm run dev
```

Then open <http://localhost:4321>.

### Commands

All commands are run from the root of the project:

| Command                   | Action                                                     |
| :------------------------ | :--------------------------------------------------------- |
| `npm install`             | Install dependencies                                       |
| `npm run dev`             | Starts local dev server at `localhost:4321`                |
| `npm run build`           | Build your production site to `./dist/`                    |
| `npm run preview`         | Preview your build locally, before deploying               |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check`           |
| `npm run astro -- --help` | Get help using the Astro CLI                               |

## Editing Content (Decap CMS)

Authorized editors can manage the site's content from the admin panel at `<your-deployed-site>/admin/`, logging in with GitHub. Edits are committed directly to this repository, after which Netlify rebuilds and redeploys the site.

| Collection | Location | What it holds |
| --- | --- | --- |
| Information | `src/content/info/general.md` | The single site-wide info entry: season, description, vision, mission, conductor, packages file, and social/contact links |
| History | `src/content/history/` | One entry per conductor tenure, with years of activity and notable works. Photos are optional; entries without one show initials. |
| Performances | `src/content/performances/` | Major works and events |
| Announcements | `src/content/announcements/` | Announcements (collection defined for this purpose) |

> ⚠️ The CMS schema is defined in **two places that must be kept in sync**:
> `public/admin/config.yml` (what editors see in Decap) and `src/content.config.ts`
> (Astro/Zod validation at build time). If you add or rename a field in one,
> update the other. See [`docs/DatabaseSchema.md`](docs/DatabaseSchema.md) for
> the full field-by-field reference.

### Running Decap CMS locally

The CMS uses Decap's local backend (`local_backend: true` in `public/admin/config.yml`), so it needs two processes running at the same time.

Terminal 1 — Decap proxy server (serves the CMS backend on `localhost:8081`):

```sh
npx decap-server
```

Terminal 2 — Astro dev server:

```sh
npm run dev
```

Then open <http://localhost:4321/admin/> and click **Login** to edit content locally. Files are written directly to `src/content/` and `src/assets/images/`.

> Optional: install the proxy locally with `npm install -D decap-server` so `npx decap-server` uses a pinned version.

## Project Structure

```text
/
├── public/
│   └── admin/
│       └── config.yml          # Decap CMS configuration
├── src/
│   ├── assets/                 # Images and logos
│   ├── components/             # Astro components (Header, Footer, cards, hero, ...)
│   │   └── ui/                 # Reusable UI primitives (icon, logo, section, separator)
│   ├── content/                # Markdown content collections
│   │   ├── info/               #   general.md — single site-wide info entry
│   │   ├── history/            #   conductor history entries
│   │   ├── performances/       #   performance entries
│   │   └── announcements/      #   announcement entries
│   ├── layouts/                # MainLayout.astro
│   ├── lib/                    # Utilities
│   ├── pages/                  # Routes: index, history, performances, book-us, admin
│   └── styles/                 # Global styles (Tailwind CSS)
├── docs/
│   ├── DatabaseSchema.md       # Content collections & field reference
│   └── SetupAndDeployment.md   # How Astro, Decap, Netlify, and GitHub OAuth fit together
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Deployment

The site is deployed on **Netlify** from this GitHub repository. Content edits made in Decap are committed to the repo's `main` branch, which triggers a fresh Netlify build and deploy.

See [`docs/SetupAndDeployment.md`](docs/SetupAndDeployment.md) for notes on how the pieces — Astro, Decap CMS, Netlify, and GitHub OAuth — connect.

## Author

This website was designed and built by **[Dylore Aquino](https://github.com/DyloreAquino)** (@DyloreAquino) — hehe. 🎉

Huge congratulations on shipping the first production release!
