# Ethan Villalovoz’s portfolio

[![CI](https://github.com/ethanvillalovoz/ethanvillalovoz.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/ethanvillalovoz/ethanvillalovoz.github.io/actions/workflows/ci.yml)

Source for [ethanvillalovoz.com](https://ethanvillalovoz.com), a single-page portfolio covering Ethan’s experience, publications, and teaching.

## Run locally

Use Node.js 22, as specified in [.nvmrc](.nvmrc) and CI. The package minimum is Node.js 20.9.

```bash
git clone https://github.com/ethanvillalovoz/ethanvillalovoz.github.io.git
cd ethanvillalovoz.github.io
nvm use
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The portfolio runs without API keys or environment variables.

## Checks

| Command | Purpose |
| --- | --- |
| `npm run validate` | Check required files, content assets, retired paths, and sitemap entries. Runs without installing dependencies. |
| `npm run check` | Run repository validation, ESLint, route-type generation, TypeScript, and a production build. Requires `npm ci`. |

Follow the [contribution guide](CONTRIBUTING.md) for documentation and application checks. Use [Design QA](docs/QA.md) for browser checks when changes affect the rendered site.

## Where things live

| File or directory | Owns |
| --- | --- |
| [src/components/HomePageClient.tsx](src/components/HomePageClient.tsx) | Intro, profile links, experience, section order, and footer |
| [src/data/research.ts](src/data/research.ts) | Publication and teaching records |
| [src/data/site.ts](src/data/site.ts) | Canonical identity and sharing metadata constants |
| [src/app/](src/app/) | Homepage entry, metadata, theme setup, and shared styles |
| [public/images/](public/images/) and [public/data/](public/data/) | Site images, CV, résumé, and papers |
| [public/llms.txt](public/llms.txt) | Plain-text portfolio overview and links, served at `/llms.txt` |
| [next.config.ts](next.config.ts) and [next-sitemap.config.js](next-sitemap.config.js) | Legacy redirects and sitemap generation |

## Deployment

Vercel serves the Next.js App Router application at the custom domain. `npm run build` runs Next.js and then `next-sitemap` to generate `public/sitemap.xml` and `public/robots.txt`. The [GitHub Actions workflow](.github/workflows/ci.yml) runs `npm run check` on pull requests, pushes to `main`, and manual runs.

## Documentation

The [documentation index](docs/README.md) links to architecture, the design contract, content maintenance, publication media provenance, and the historical experiment archive.

Report security issues privately using [SECURITY.md](SECURITY.md). Original site code is [MIT licensed](LICENSE). See [third-party notices](THIRD_PARTY_NOTICES.md) for terms on research material, photographs, fonts, marks, and artwork.
