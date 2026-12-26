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

Pages are Markdown files under `src/content/{en,de,da}/`. Edit, commit, push — the site rebuilds automatically.
Keep secrets (Wi-Fi, key codes, phone numbers) **out of this repo**: it is public.
