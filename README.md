# Plan seansów · MCU watch order

An unofficial fan guide to Marvel movies and series in story order. Mark what you have watched, pick optional series, and see where each title streams in Poland, the US, the UK, Germany and Spain.

**Live site:** https://baxy-it.github.io/mcu-watch-order/ (Polish) · [English](https://baxy-it.github.io/mcu-watch-order/en/) · [Deutsch](https://baxy-it.github.io/mcu-watch-order/de/) · [Español](https://baxy-it.github.io/mcu-watch-order/es/)

A side project by [BAXY IT](https://baxy.it/), a product studio from Gdynia, Poland.

## What it is

- A static site. No framework, no npm dependencies, no API keys.
- No cookies, analytics, ads or third-party scripts. Progress is saved in the browser's localStorage, and only after the visitor turns saving on.
- Four languages with their own URLs, canonical and hreflang links, JSON-LD, a sitemap and share images.
- Illustrations are drawn from geometric shapes for this project. No stills or posters from the productions.

## Run it locally

Requires Node.js 22 or newer.

```sh
node build-pages.cjs
node kontrola.cjs
PAGES_BASE_URL=http://127.0.0.1:8080/ node prepare-pages.cjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory _site
```

Then open http://127.0.0.1:8080/.

| Step | What it does |
| --- | --- |
| `build-pages.cjs` | Writes the four language pages and the legal pages into `strona/` from the sources below. |
| `kontrola.cjs` | Tests the catalogue, viewing order, streaming links, translations, metadata and legal pages. |
| `prepare-pages.cjs` | Copies `strona/` to `_site/` and adds canonical URLs, hreflang, `sitemap.xml`, `robots.txt` and `404.html` for the given base URL. |

## Where to edit

| File | Content |
| --- | --- |
| `strona/catalog.js` | Titles, viewing order, notes and Polish streaming links |
| `strona/regional.js` | Streaming links and search links for all five countries |
| `strona/sources.js` | References and comic comparisons |
| `strona/i18n.js` | English, German and Spanish translations of the Polish base strings |
| `locales/template.html` | Page template |
| `locales/legal.cjs` | Terms of use and privacy policy (Polish and English), operator details |
| `strona/app.js`, `strona/style.css` | Application code and styles |

The HTML files in `strona/` are generated. Edit the sources and run `build-pages.cjs`, otherwise the pull request check fails.

## Deployment

A push to `main` runs `.github/workflows/pages.yml`, which builds, tests and publishes `_site` to GitHub Pages. The workflow reads the site address from the Pages configuration, so a custom domain needs no code change. Pull requests run the same build and tests without publishing.

Work goes through pull requests: feature branch → `dev` → `main`.

## Contributing

Corrections to the order, running times and streaming links are welcome. Streaming links were collected on 1 January 2027 and go stale. Open an issue or a pull request against `dev` and include a source for the change.

## Licence

Code, texts and illustrations are available under the [MIT licence](LICENSE). The Anton and Inter fonts in `strona/fonts/` are licensed under the SIL Open Font License 1.1, see the licence files next to them. The fonts are subsets of the original files, saved as WOFF2.

## Disclaimer

This is an independent fan project. It is not affiliated with, endorsed by or sponsored by Marvel, Disney, Sony or any streaming service. Titles, character names and service names are used only to identify the productions and belong to their owners. The site hosts no films or series.
