# gentianapp.com

The website of Gentian – Explore Switzerland, a travel guide for iPhone and iPad.

## Build

Node.js 22 is all that is needed. There are no packages to install.

```bash
node build.mjs
```

```bash
node tools/check.mjs
```

The site is written to `dist/`. Pages are in `src/pages`, colours and layout in `src/site.css`, addresses and contact details in `src/site.mjs`. Files in `static` are copied as they are.

## Publish

`.github/workflows/pages.yml` builds and checks every push, and publishes `main` to GitHub Pages. In the repository's settings, Pages must have **GitHub Actions** as its source.

## Pictures

The pictures in `static/img` are made once with the scripts in `tools` and committed. Credits and licences are in `src/photos.json` and shown on the page “Data sources and photo credits”.
