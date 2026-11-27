# Ayana Ussenbayeva: personal page

A one-page site about my work in NLP: what I build, how I debug models, my thesis and my IEEE paper.

The headline is tagged the way my named entity recognition models tag text (`PER`, `LOC`, `LANG`).

## Stack

- Next.js (App Router) and React
- Plain CSS, no UI library
- Self-hosted fonts: Bitter and Fira Sans (SIL Open Font License, see `public/fonts`)
- Deployed on Vercel

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Edit the content

All text and links live in `content.js`. A link left as `""` is hidden on the page.

## Add a language

1. Copy the `en` block in `content.js` and translate it under a new code, for example `kk`.
2. Add the code to `localeOrder`.

The language buttons are built from `localeOrder`, so nothing else needs to change.
