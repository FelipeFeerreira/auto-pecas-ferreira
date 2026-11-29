# Auto Peças Ferreira — parts catalog with WhatsApp quotes

Static auto parts catalog for a local store serving Salto, Itu and Pardinho (Brazil). Visitors search by part name, brand or reference code, build a quote list and send it to the store on WhatsApp. There is no online payment. The site UI is in Portuguese.

**Live:** https://felipefeerreira.github.io/auto-pecas-ferreira/

## Features

- Search, category and brand filters, and price sorting over 20 parts
- One pre-rendered page per part, with vehicle compatibility, JSON-LD and breadcrumbs
- Quote list saved in the browser and sent as a ready-made WhatsApp message

## Stack

Plain HTML, CSS and JavaScript, with no framework or dependencies. A single Node script (`build.js`) generates the part pages, `sitemap.xml`, `robots.txt`, the static catalog markup and the inlined CSS.

## Run locally

```bash
node build.js
python3 -m http.server 8000   # then open http://localhost:8000
```

The 404 page uses the `/auto-pecas-ferreira/` base path used by GitHub Pages.

## Update the catalog

Edit `assets/produtos.js` (the single source for names, prices and stock), then run `node build.js`. This file is public: never add purchase costs or customer data to it.

## Layout

| Path | Purpose |
|---|---|
| `index.html`, `produtos.html`, `carrinho.html`, `404.html` | Home, catalog, quote list, not-found page |
| `p/` | Generated part pages (`templates/produto.tpl`) |
| `assets/` | Catalog data, scripts, stylesheet and fonts |
| `oficina/` | Workshop landing page, exported separately |

## Credits

Fraunces and DM Sans fonts under the SIL Open Font License (see `assets/fonts/`). Visual structure follows my [ember-oak-coffee](https://github.com/FelipeFeerreira/ember-oak-coffee) project. The home page artwork is an illustration, not a photo of the store.

Deployed with GitHub Pages from the `main` branch.
