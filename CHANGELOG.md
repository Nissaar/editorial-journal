# Changelog

## v1.0.1 (2026-12-18)

- Achieved 100/100 Ghost v6 `gscan` compliance (0 errors, 0 warnings, 0 recommendations).
- Replaced deprecated `{{twitter_url}}` / `{{facebook_url}}` with `{{social_url}}`.
- Added native support for Ghost Admin custom fonts (`--gh-font-heading` and `--gh-font-body`).
- Updated `{{#get}}` limits on directory pages to Ghost v6 supported `limit="100"`.

## v1.0.0 (2026-12-18)

- Initial open-source release for Ghost 5.x and 6.x.
- Swiss-editorial design system with Obsidian Black, Forest Emerald, and Editorial Crimson accents, plus instant Editorial Light / Obsidian Dark appearance switching.
- 100% self-hosted `Plus Jakarta Sans`, `Fraunces`, `Inter Variable`, and `JetBrains Mono Variable` WOFF2 subsets (zero external Google Fonts requests).
- Asymmetric Magazine Bento front page (featured lead story + numbered *Latest Dispatches* column + 3-column editorial story grid + async Load More pagination).
- Long-form technical & editorial reading view: reading progress bar, floating IntersectionObserver table of contents rail, IDE code blocks with copy buttons, responsive tables, uncropped `.svg` diagram framing, and click-to-zoom figure lightbox.
- Built-in directory templates for `/tags/`, `/series/`, and `/archive/`.
