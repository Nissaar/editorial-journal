# Editorial Journal — Modern Ghost Theme

A crisp, high-contrast **Swiss-editorial magazine theme for Ghost 5.x & 6.x**, built for technical publications, engineering journals, and independent writers.

Designed around a timeless **Jet Black, Forest Emerald, and Editorial Crimson** print-inspired palette with an instant **Editorial Light / Obsidian Dark** toggle, self-hosted variable typography, and first-class support for technical diagrams and code.

---

## Highlights

- **Print-Inspired Color Architecture**: Paper white (`#FFFFFF`) & stone (`#F6F7F6`) surfaces with jet-black (`#0A0A0B`) headlines and editorial rules, Forest Emerald (`#0D7A43`) interactive accents, and Editorial Crimson (`#D92D20`) lead stamps and dispatch numerals — plus one-click **Obsidian Dark** (`#080909`) mode.
- **Zero External Font Requests**: Bundles `Plus Jakarta Sans`, `Fraunces` (editorial italic serif), `Inter Variable`, and `JetBrains Mono Variable` WOFF2 subsets (`~230 KB` total) for instant rendering and full reader privacy.
- **Magazine Bento Homepage**:
  - Two-tier masthead with an optional horizontal **Category Ribbon** automatically populated from your top public tags.
  - Asymmetric **Bento Hero** pairing your latest **Featured Story** with a numbered *Latest Dispatches* (`01`, `02`, `03`) column.
  - Optional **Curated Collections** band and a responsive 3-column story grid with async **Load more** pagination.
- **Built for Long-Form Essays & Technical Deep-Dives**:
  - Top reading progress bar and centered classic magazine article headers.
  - Whisper-quiet floating **In this article** Table of Contents rail (`IntersectionObserver` scroll spy).
  - Uncropped framing for `.svg` architecture diagrams (`object-fit: contain`) + click-to-zoom full-screen lightbox on every figure.
  - Clean dark IDE code blocks with language headers and one-click **Copy** buttons.
  - Native Ghost Search (`⌘K` / `Ctrl+K` keyboard shortcut), Ghost Members Portal, and Ghost Comments support.

---

## Quick Installation (Any Ghost Site)

1. Download **`editorial-journal.zip`** from the [Releases](../../releases) page (or build it locally with `./scripts/package.sh`).
2. Open your **Ghost Admin** panel → **Settings** (gear icon) → **Design & branding** → **Change theme**.
3. Click **Upload theme**, select `editorial-journal.zip`, and click **Activate**.

Out of the box, the theme adapts automatically to your Ghost site title, description, publication icon/logo, navigation links, authors, and public tags — no code edits required.

---

## Optional Directory Routes (`/series/`, `/archive/`, `/topics/`)

Editorial Journal ships with three built-in directory templates that automatically populate from your Ghost content:

- **`page-tags.hbs`** — Live-filterable **Topics & Subjects** grid (works automatically if you create a static page with slug `tags`, or map `/topics/` in `routes.yaml`).
- **`page-series.hbs`** — **Featured Series** showcase grouping your top public categories with their latest articles.
- **`page-archive.hbs`** — Instant-searchable **Chronological Archive** of every published post.

To enable `/series/`, `/archive/`, and `/topics/` without creating empty pages, upload the following `routes.yaml` in **Ghost Admin → Settings → Labs → Routes**:

```yaml
routes:
  /series/: page-series
  /archive/: page-archive
  /topics/: page-tags

collections:
  /:
    permalink: /{slug}/
    template: index

taxonomies:
  tag: /tag/{slug}/
  author: /author/{slug}/
```

---

## Custom Theme Settings (Ghost Admin → Design & branding → Theme)

| Setting | Type | Default | Description |
|---|---|---|---|
| `publication_label` | Text | `The Editorial Journal` | Italic serif subtitle displayed beneath your site title in the masthead |
| `default_appearance` | Select | `Editorial Light` | Default color mode for new visitors (`Editorial Light`, `Obsidian Dark`, or `System`) |
| `header_cta` | Select | `RSS Feed` | Right-hand masthead button (`RSS Feed` or Ghost Members `Portal Subscribe`) |
| `show_category_ribbon` | Boolean | `true` | Displays the horizontal top-categories bar below the main navigation on the homepage and tag pages |
| `show_collections_band` | Boolean | `false` | Displays a 4-card *Curated Collections* band between the Bento Hero and the main story grid |
| `show_table_of_contents` | Boolean | `true` | Generates a sticky floating *In this article* rail from `h2` and `h3` headings |
| `author_tagline` | Text | *(empty)* | Optional role/subtitle under the author's name on article headers (falls back to author location) |
| `github_url` | Text | *(empty)* | Optional GitHub profile link in the footer and author card |
| `linkedin_url` | Text | *(empty)* | Optional LinkedIn profile link in the footer and author card |
| `about_website_url` | Text | *(empty)* | Optional personal website link in the footer |

---

## Building From Source

```bash
./scripts/package.sh
# Produces dist/editorial-journal.zip ready to upload to Ghost Admin
```

Validate with Ghost's official `gscan` linter:

```bash
npx gscan .
```

---

## License

Released under the [MIT License](LICENSE). Free for personal and commercial Ghost publications.
