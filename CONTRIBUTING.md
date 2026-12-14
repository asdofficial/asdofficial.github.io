# Contributing to asdofficial.github.io

Thanks for helping improve the ASD Official website.

## Prerequisites

- Node.js 20+
- npm

## Local setup

```bash
npm install
npm run dev
```

## Checks before opening a PR

All changes must pass typechecking, unit tests, and the production build (matching `.github/workflows/deploy.yml`):

```bash
npm run lint
npm test
npm run build
```
