# Database Schema

This site does not use a traditional database. Content is stored as Markdown files with YAML frontmatter under `src/content/`, and the schema is defined in two places:

- **`public/admin/config.yml`** — the Decap CMS configuration. It defines the collections and fields that editors see in the `/admin` panel and controls how entries are written.
- **`src/content.config.ts`** — the Astro content collection schemas (Zod). They validate the frontmatter at build time and define the types used in the site.

Both files should be kept in sync. If a field is added, renamed, or changes type in `config.yml`, update `src/content.config.ts` as well.

## Global Configuration

| Setting | Value | Meaning |
| --- | --- | --- |
| `backend.name` | `github` | Content is committed to GitHub via the Decap GitHub backend. |
| `backend.repo` | `ateneo-college-glee-club/acgc-site` | Repository that stores the content. |
| `backend.branch` | `main` | Branch that Decap commits to. |
| `local_backend` | `true` | Enables the local backend (`npx decap-server`) for development without GitHub OAuth. |
| `media_folder` | `src/assets/images` | Folder where uploaded media is stored. |
| `public_folder` | `src/assets/images` | Path prefix written into frontmatter for uploaded media. |

Each collection maps to a folder of Markdown files. The filename (without `.md`) acts as the entry ID used by Astro's content loader.

## Collections

### `info` — Information

- **Folder:** `src/content/info`
- **Create new entries:** disabled (`create: false`); this is a single, site-wide info entry (currently `general.md`).

| Field | Widget | Required | Astro type | Notes |
| --- | --- | --- | --- | --- |
| `season` | number | yes | `number` | Current season number. |
| `description` | string | yes | `string` | Short description shown on the home page. |
| `history-intro` | text | no | `string` (optional) | Historical introduction shown at the top of the History page. |
| `vision` | string | yes | `string` | Organization vision. |
| `mission` | string | yes | `string` | Organization mission. |
| `conductor-image` | image | yes | `string` | Path to the conductor's photo. |
| `conductor-name` | string | yes | `string` | Name of the current conductor. |
| `conductor-description` | text | no | `string` (optional) | Longer bio of the current conductor, shown in the home page spotlight. |
| `body-description-1` | text | no | `string` (optional) | Text-only home page section below Mission and Vision. |
| `body-description-2` | text | no | `string` (optional) | Copy shown beside Image Showcase 1 (image on the left). |
| `body-description-3` | text | no | `string` (optional) | Copy shown beside Image Showcase 2 (image on the right). |
| `image-showcase-1` | image | no | `string` (optional) | Image shown on the left of Body Description 2. |
| `image-showcase-2` | image | no | `string` (optional) | Image shown on the right of Body Description 3. |
| `packages` | file | no | `string` (optional) | Link/path to a downloadable file. |
| `instagram` | string | no | `string` (optional) | Instagram profile URL. |
| `facebook` | string | no | `string` (optional) | Facebook page URL. |
| `tiktok` | string | no | `string` (optional) | TikTok profile URL. |
| `email` | string | no | `string` (optional) | Contact email address. |

Example frontmatter:

```yaml
---
season: 106
description: >
  The oldest university choir in the Philippines, celebrating 105 years of
  Musical Excellence.
history-intro: >
  Historical introduction shown at the top of the History page.
vision: |
  Vision vision vision
mission: |
  Mission mission mission
conductor-image: src/assets/images/ui.png
conductor-name: Ms. Phoebe Bitoon-Fajardo
conductor-description: >
  Ms. Phoebe Bitoon-Fajardo is the current conductor of the Ateneo College
  Glee Club, leading the choir through its 106th season of musical excellence.
body-description-1: >
  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
body-description-2: >
  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.
body-description-3: >
  Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.
image-showcase-1: src/assets/bannertest.jpg
image-showcase-2: src/assets/background.png
packages: /uploads/sample-packages.pdf
instagram: https://www.instagram.com/yourpage
facebook: https://www.facebook.com/yourpage
tiktok: https://www.tiktok.com/@yourpage
email: name@example.com
---
```

### `history` — History

- **Folder:** `src/content/history`
- **Create new entries:** enabled.

| Field | Widget | Required | Astro type | Notes |
| --- | --- | --- | --- | --- |
| `conductor-image` | image | no | `string` (optional) | Path to the conductor's photo. When omitted, the site shows the conductor's initials instead. |
| `conductor-name` | string | yes | `string` | Name of the conductor for this period. |
| `years-of-act` | string | yes | `string` | Years of activity (for example, `2010–2015`). |
| `description` | text | no | `string` (optional) | Short blurb shown in this conductor's modal on the history page. |
| `notable-works` | list (object) | no | `array<object>` | Optional list of achievements. |
| `notable-works[].event` | string | yes | `string` | Event or competition. |
| `notable-works[].achievement` | string | no | `string` (optional) | Award or achievement. |
| `notable-works[].year` | number | yes | `number` | Year of the event/achievement. |

The CMS list summary is rendered as `{{fields.year}} — {{fields.event}}`.

Example frontmatter:

```yaml
---
conductor-image: src/assets/images/conductor.jpg
conductor-name: Ms. Phoebe Bitoon-Fajardo
years-of-act: "2015–2020"
description: A brief note about this conductor's tenure.
notable-works:
  - event: National Choral Competition
    achievement: First Place
    year: 2018
  - event: International Choir Festival
    year: 2019
---
```

`conductor-image` is optional; entries without a photo are still valid and render an initials placeholder on the History page.

### `performances` — Performances

- **Folder:** `src/content/performances`
- **Create new entries:** enabled.

| Field | Widget | Required | Astro type | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes | `string` | Name of the performance. |
| `type` | select | yes | `"Major Work" \| "Event"` | `Major Work` = organized by the ACGC; `Event` = an external engagement the ACGC was invited to. |
| `date` | datetime | yes | `Date` | Date-only picker (`YYYY-MM-DD`), defaults to the current date, coerced to a `Date` by Astro. Used for sorting. |
| `date-text` | string | no | `string` (optional) | Optional display override for recurring or multi-day dates, e.g. `Every Sunday` or `February 19–21, 2026`. |
| `description` | text | no | `string` (optional) | Description of the performance. |
| `venue` | string | no | `string` (optional) | Where the performance took place. |
| `featured-works` | text | no | `string` (optional) | Repertoire / notable works performed. Free text; line breaks are preserved. |
| `conductor-name` | string | no | `string` (optional) | Conductor for this performance, if different from the current one. |
| `featured-artists` | text | no | `string` (optional) | Featured artists, soloists, or musicians. Free text; line breaks are preserved. |
| `images` | list (image) | no | `string[]` (optional) | List of gallery image paths. |
| `video-link` | string | no | `string` (optional) | URL to a video recording. |
| `facebook-link` | string | no | `string` (optional) | URL to a Facebook post about this performance. |
| `instagram-link` | string | no | `string` (optional) | URL to an Instagram post about this performance. |

For recurring or multi-day events, `date` is still required for sorting; use `date-text` to show the recurrence or date range on the card and modal (for example, `Every September` or `February 19–21, 2026`).

Example frontmatter:

```yaml
---
name: Season 106 Launch Concert
type: Major Work
date: 2026-09-15
description: Opening concert of the season.
conductor-name: Ms. Phoebe Bitoon-Fajardo
venue: Church of the Gesù, Ateneo de Manila University
featured-works: |
  Misa de Pascua — Ryan Cayabyab
  Gloria — Antonio Vivaldi
featured-artists: |
  ACGC with guest soloists
  Ateneo de Manila instrumentalists
images:
  - src/assets/images/uploads/concert-1.jpg
  - src/assets/images/uploads/concert-2.jpg
video-link: https://www.youtube.com/watch?v=example
facebook-link: https://www.facebook.com/ateneocollegegleeclub/posts/example
instagram-link: https://www.instagram.com/p/example
---
```

### `announcements` — Announcements

- **Folder:** `src/content/announcements`
- **Create new entries:** enabled.

| Field | Widget | Required | Astro type | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes | `string` | Announcement headline. |
| `description` | string | yes | `string` | Body/summary text. |
| `images` | list (image) | no | `string[]` (optional) | Attached images. |
| `links` | list (object) | no | `{ name: string; url: string }[]` (optional) | Related links. |
| `links[].name` | string | yes | `string` | Display name for the link. |
| `links[].url` | string | yes | `string` | Link URL. |

Example frontmatter:

```yaml
---
title: "Season 106 Auditions"
description: "The Ateneo de Manila College Glee Club is holding auditions for Season 106."
images: ["bannertest.jpg", "background.png"]
links:
  - name: "Facebook"
    url: "https://www.facebook.com/ateneocollegegleeclub"
---
```

## Schema Notes

- **Media paths:** `media_folder` and `public_folder` are both `src/assets/images`. Uploaded images referenced from frontmatter are therefore stored and referenced using that same source path.
- **Optional fields** (`required: false` in the CMS) must also be marked `.optional()` in the Astro schemas; otherwise a missing value fails the build.
