# Ayana Ussenbayeva: personal page

A one-page site about me: interests, education, projects and what I want to learn. Dark theme, an interactive BIO tagging card, project cards and short sections.

The headline is tagged with entity types from KazNERD, an open Kazakh NER dataset (`PERSON`, `GPE`, `LANGUAGE`). The bar chart uses tags from my own dataset (`ROUTE_NUM`, `STREET_NAME`).

## Stack

- Next.js (App Router) and React
- Plain CSS, no UI library
- Self-hosted fonts: Fira Sans (SIL Open Font License) and DejaVu Sans Mono (see `public/fonts`)
- Deployed on Vercel

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Edit the content

All text and links live in `content.js`. A link left as `""` is hidden on the page.

Optional photo: put the file in `public/` (for example `public/photo.jpg`) and set `photo = "/photo.jpg"` in `content.js`. It appears as a round avatar next to the status badge at the top.

## Add a language

1. Copy the `en` block in `content.js` and translate it under a new code, for example `kk`.
2. Add the code to `localeOrder`.

The language buttons are built from `localeOrder`, so nothing else needs to change.
