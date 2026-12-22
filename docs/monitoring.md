# Monitoring guide

Monitoring is optional and must not send personal information or confidential client data.

## Health document

The production build writes `health.json` with project name, content status, geography status, and whether the interactive map is enabled. `/health` displays that document. Neither surface includes secrets or visitor records.

## Health-check script

```bash
npm run build
npm run health
npm run health -- --url http://127.0.0.1:4173
```

The script writes `health-check-report.json`. It checks critical build files, refuses secret-like fields in `health.json`, confirms unlocated public records have no coordinates, and confirms the service worker still refuses map tiles. With `--url`, it also requests the home page, health document, sitemap, robots file, and a stable place path.

## Alerts

This repository does not send alerts. If a later host or uptime service is added, point it at `/health.json` or `/`, keep the interval modest, and do not include visitor data in the alert body.

## Graceful degradation

If the map, analytics, or an external link fails, the location list and local passport or favourite data should remain usable. The error boundary shows a recovery message if rendering fails.
