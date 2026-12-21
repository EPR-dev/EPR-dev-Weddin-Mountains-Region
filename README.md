# Weddin Mountains Region

First visitor-experience shell for the Weddin Mountains Region, built with Legend & Layer Core.

This repository copies the Legend & Layer framework and points it at a client configuration. Framework modules are unchanged. Places, the Grenfell Town Walk, and practical visitor information come from the 2023 Weddin Mountains Region Visitor Guide.

The project is unlocated. The interactive map stays off until verified coordinates are supplied. Use the place list, search, filters, and trail stop list.

## Source

- Visitor guide PDF: https://visitweddin.com.au/wp-content/uploads/2023/02/Weddin-Mountains-Region_Visitor-Guide_Links_Spread.pdf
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
