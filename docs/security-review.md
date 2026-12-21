# Security review and threat model

This review covers the Phase 6 static visitor framework. It is not a formal security, privacy, or accessibility certification. Specialist review is still required before a client deployment that adds authentication, payments, personal data, or administrative access.

## Assets

- Project configuration and public content
- Geographic datasets
- Device-local passport, favourite, and trail-progress records
- Local demonstration analytics
- Hosting credentials, which must stay outside the repository

## Threats and current controls

| Threat | Current control | Residual risk |
| --- | --- | --- |
| Cross-site scripting from imported text | React text rendering; JSON-LD is escaped before it is written into a script tag | A future HTML renderer could reintroduce XSS |
| Malicious imported content | Zod validation of configuration and datasets; https or root-relative URLs only | Content owners can still publish misleading text |
| URL injection | External links are schema-checked; QR paths stay human-readable and reject secret-like values | Operators must still review supplied URLs |
| Exposed credentials | `.env` is gitignored; `.env.example` contains only `LL_PROJECT_CONFIG`; no analytics secrets | A later provider key must stay in host environment variables |
| Insecure serverless endpoints | No serverless collector is implemented | A later shared analytics endpoint needs its own review |
| Dependency vulnerabilities | Lockfile, CI `npm audit --omit=dev --audit-level=high` | Audit results change over time |
| Excessive API usage | Maps stay off without verified geography; OSM tiles are development-only and not cached | A later production tile provider needs quotas |
| Improper permissions | Geolocation is requested only by features that need it; Permissions-Policy allows geolocation for this origin | Browser permission prompts still depend on the visitor |
| Cross-client data exposure | Each deployment uses its own configuration and data files | Operators must not reuse another client's files |
| Sensitive geographic data | Unlocated records omit coordinates; public export requires `publication.authorised` | Publication remains an owner decision |
| Unnecessary personal information | Privacy flags reject accounts, personal information, and precise visitor location | Local storage can still hold engagement IDs on the device |

## Headers

Vercel and Netlify configs set a Content Security Policy, Referrer-Policy, `nosniff`, frame denial, Permissions-Policy, and HSTS. The policy keeps `strict-origin-when-cross-origin` so map tiles can still send a Referer when a later verified project enables a basemap.

Vite preview does not apply those host headers. Production header checks belong on the chosen host.

## What this review does not claim

- No penetration test was performed.
- No formal privacy impact assessment was completed.
- Automated tests and `npm audit` do not make the system certified secure.
