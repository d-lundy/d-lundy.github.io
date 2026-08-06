# d-lundy.github.io

Astro + React personal site. The home page is the writing index; `/about` carries the profile card.

Install [pnpm](https://pnpm.io/installation) and then run:

```bash
pnpm install
pnpm run dev
```

## Writing a post

Posts are an Astro content collection. Add a markdown file to `src/content/blog/`; the filename becomes the URL slug.

```yaml
---
title: "Post title"
description: "One or two sentences. Used on the index and in the meta description."
pubDate: 2026-08-06
tags: ["\.NET", "Azure"]
draft: false # omit to publish; set true to hide
updatedDate: 2026-08-09 # optional
---
```

The schema lives in `src/content.config.ts` and the build fails on a frontmatter mismatch, so a typo in a field name is caught rather than silently dropped.

## Checks

Linting and formatting run through [Ultracite](https://www.ultracite.ai) over oxlint and oxfmt. `check` verifies formatting, lint rules and types in one pass (type-aware linting is enabled via `options.typeAware` in `oxlint.config.ts`, backed by `oxlint-tsgolint`); `fix` autofixes what it can:

```bash
pnpm run check
pnpm run fix
```

## Notes

Every page is static HTML. The theme toggle is the only hydrated React island; everything else is React rendered at build time and ships no JavaScript.

Tailwind v4 is wired through `@tailwindcss/vite`, not PostCSS, because Vite resolves `@import "tailwindcss"` before PostCSS plugins run. `src/styles/global.css` must use `@import "tailwindcss"` and not the v3 `@tailwind` directives, which emit no theme layer and silently drop any utility depending on a theme value.

Fonts are loaded from Google Fonts. Self-hosting them would remove a third-party round trip on first paint and is the main outstanding performance item.
