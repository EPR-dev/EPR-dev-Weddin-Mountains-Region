# Deployment and rollback

## Deploy

1. Confirm `npm run validate`, `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` pass.
2. Run `npm run health` against `dist/`.
3. Deploy `dist/` to the client's Vercel or Netlify project.
4. Open `/`, `/health`, `/places`, and one static place page.
5. Record the deploy identifier, configuration path, and owner.

## Rollback

1. Identify the previous successful deploy in the host dashboard.
2. Restore that deploy. Do not rebuild from an unreviewed branch unless the previous artefact is unavailable.
3. Confirm `/health.json` and the home page load.
4. If a service worker caches a broken shell, bump the cache version in `public/sw.js` and `src/modules/offline/cache-policy.ts`, rebuild, and redeploy.
5. Visitor passport and favourite data stay on the device. A rollback does not clear them.

## Backup

Keep the configuration, datasets, and last successful `dist/` artefact. Do not back up visitor `localStorage` from devices.
