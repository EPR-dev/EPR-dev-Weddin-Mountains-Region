# New project creation

```bash
npm run create-project -- --name "Example Walk" --client "Example Org" --archetype heritage-trail --region "Example Region" --out ./generated-projects/example-walk --hosting vercel
```

The CLI writes:

- `project.config.json`
- unlocated fictional datasets
- a simple fictional logo
- brand-guide fields ready to replace from the client's own guide
- a missing mapping-header photograph, until a real photo is supplied
- `.env.example`
- hosting config
- README
- release checklist

The generated project stays unlocated, keeps maps off, and leaves publication unauthorised. It does not copy secrets, real visitor data, or another client's assets.

Point `LL_PROJECT_CONFIG` at the generated configuration, then run `npm run validate`.
