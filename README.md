# ASD Official Portal

Source repository for [asdofficial.github.io](https://asdofficial.github.io/), the official website and software catalog for ASD Official.

[![Deploy to GitHub Pages](https://github.com/asdofficial/asdofficial.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/asdofficial/asdofficial.github.io/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-71717a?style=flat-square)](LICENSE)

## Stack

- React 19 and TypeScript
- Vite 8 and Tailwind CSS v4
- GitHub Pages deployment via `.github/workflows/deploy.yml`

## Project structure

- `src/data/siteConfig.ts`: site metadata, engineering notes, and curated repository entries
- `src/data/projects.ts`: software product definitions and release metadata
- `src/components/`: page views, navigation, architecture diagram, and preview frames
- `src/utils/portfolioLogic.ts`: portfolio filtering and formatting helpers with unit tests

## Local development

```bash
git clone https://github.com/asdofficial/asdofficial.github.io.git
cd asdofficial.github.io
npm install
npm run dev
```

## Verification

```bash
npm run lint
npm test
npm run build
```

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md) for contribution and reporting details. Licensed under the [MIT License](LICENSE).
