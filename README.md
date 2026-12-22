# Weddin Mountains Region

First visitor-experience shell for the Weddin Mountains Region, built with Legend & Layer Core.

This repository copies the Legend & Layer framework and points it at a client configuration. Places, the Grenfell Town Walk, and practical visitor information come from the 2023 Weddin Mountains Region Visitor Guide. The dashboard uses a Google Maps base map with Weddin branding overlaid.

The dashboard shows a regional Google base map beside the visitor guide. Place pins use coordinates returned by Google Maps lookups of the visitor-guide listings. Each category has its own pin colour and emoji. Search, category chips, and town chips change which pins appear. Overlapping pins cluster until the map is zoomed in. A clicked place leads with the visitor-guide listing, including phone and email when those fields are stored. Listings that could not be matched stay off the map. Use the place list, search, filters, and trail stop list.

If `VITE_GOOGLE_MAPS_KEY` is set, the official Maps Embed API is used. Without a key, the preview uses Google’s keyless embed and the official API stays ready for a supplied key.

## Source

- Visitor guide PDF: https://visitweddin.com.au/wp-content/uploads/2023/02/Weddin-Mountains-Region_Visitor-Guide_Links_Spread.pdf
- Regional map centre: Wikipedia, Weddin Shire, 33°54′S 148°09′E, https://en.wikipedia.org/wiki/Weddin_Shire
- Later sources, not imported in this shell: https://www.weddin.nsw.gov.au/Home and https://visitweddin.com.au/

See `content/README.md` for what the PDF contributed and what could not be imported.

## Setup

```bash
npm ci
npm run validate
npm run dev
```

`LL_PROJECT_CONFIG` defaults to `project.config.json` in the npm scripts.

## Checks

```bash
npm run validate
npm run quality
npm run typecheck
npm run lint
npm test
npm run build
```

Publication is not authorised. No secrets belong in this repository.
