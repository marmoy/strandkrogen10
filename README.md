# Strandkrogen 10 — guest guidebook

Source for the guest guidebook of our vacation home at Strandkrogen 10, Hasmark Strand (Funen, Denmark).
Replaces the old Google Sites version of [hasmarkstrand.com](https://www.hasmarkstrand.com/).

- **Stack:** [Astro](https://astro.build) (static), [Pagefind](https://pagefind.app) search
- **Languages:** English, German, Danish (`/en`, `/de`, `/da`)
- **Hosting:** GitHub Pages, deployed by GitHub Actions on every push to `main`
- **Preview:** https://marmoy.github.io/strandkrogen10/

## Development

Requires Node 22 (`nvm use`).

```sh
npm install
npm run dev      # local dev server
npm run build    # production build + search index into dist/
npm run preview  # serve dist/
```

## Editing content

Pages are Markdown (`.md`) or MDX (`.mdx`) files under `src/content/<lang>/<section>/`. Edit, commit, push. The site rebuilds automatically.
Keep secrets (Wi-Fi, key codes, phone numbers) **out of this repo**: it is public.

- **Sections:** `arrive`, `stay`, `area`, `leave`. The frontmatter fields `section`, `group`, `order` and `icon` decide where a page appears in the navigation. See `src/lib/guide.ts` for the groups, and pick icon names from [lucide.dev/icons](https://lucide.dev/icons).
- **Translations:** copy `src/content/en/stay/hot-tub.mdx` to `src/content/de/stay/hot-tub.mdx` and translate it. Until a translation exists, the English page is shown with a notice. UI text lives in `src/i18n/ui.ts`.
- **Links** between pages are written root-relative, like `/en/stay/kitchen/`. The base path is added at build time.

### Building blocks (MDX)

These are available in `.mdx` files without importing:

```mdx
<Callout type="tip|warning|note">Text</Callout>

<Steps>

1. First step
2. Second step

</Steps>

<PhotoGrid columns={2}>

![Alt text](../../../assets/…/01.jpg)

</PhotoGrid>

<Video id="YouTubeId" title="What the video shows" />

<Checklist id="unique-id">

- Item one
- Item two

</Checklist>

<RouteMap to="beach|recycling|minigolf|camp" />
```

Walking routes live in `src/data/routes.json` (built from OpenStreetMap data); the destination names and hints are in `src/i18n/ui.ts` (`route.*`).

See `src/content/en/stay/hot-tub.mdx` and `src/content/en/leave/check-out.mdx` for examples.
