# Jazeem's Blog

Ideas shouldn't sit behind a paywall.

Site: https://jazeem-azeez.github.io/blog.github.io

## Write

Posts live in `content/posts/`:

```md
---
title: My next post
date: 2026-08-30
tags:
  - notes
---

Body here.
```

The homepage is `content/index.md`.

## Preview locally

Needs Node 22+.

```bash
npm ci
npx quartz plugin install --from-config
npx quartz build --serve
```

## Deploy

Pushes to `main` build and publish through GitHub Actions. In the repo settings, Pages source should be **GitHub Actions**.
