# Hosting guide

The production output is a static Vite build in `dist/`. No serverless function is required for the current visitor features.

## Local

```bash
npm ci
npm run build
npm run preview
```

Vite preview does not apply Vercel or Netlify headers.

## Vercel

`vercel.json` publishes the static build, keeps existing files such as static place pages, and falls unmatched routes back to `index.html`. It also sets the security headers listed in `docs/security-review.md`.

Set `LL_PROJECT_CONFIG` in the Vercel project if the deployment is not the default tourism example.

## Netlify

`netlify.toml` builds with `npm run build`, publishes `dist`, and rewrites unmatched routes to `index.html`. Existing files take precedence. `public/_headers` is copied into the build as a second header source.

## Environment

Copy `.env.example`. It contains only the public configuration path. Never commit real credentials.

## Independent deployments

Each client deployment needs its own configuration, data, domain, analytics setting, and hosting project. Do not share another client's files.
