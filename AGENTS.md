# AGENTS.md

Rules for AI-assisted development on Legend & Layer Core.

Read this file before changing the repository. Also read `docs/architecture.md`, `docs/configuration.md`, and `docs/risks-and-licensing.md`.

## Product rules

- This is a reusable framework, not a single-client site.
- Do not hard-code client names, locations, colours, or feature sets that belong in configuration or data files.
- Keep client deployments independent. Do not introduce a multi-tenant SaaS architecture unless Eric explicitly asks for it.
- Demonstration content must stay labelled fictional or illustrative.
- Do not copy code, secrets, visitor data, or assets from other Legend & Layer repositories, including the studio site.

## Client isolation

- Preserve client isolation. A change for one example or deployment must not rewrite another client's content, data, branding, or configuration.
- Do not move client-specific content into `src/core` or shared modules.
- Do not commit credentials, API keys, private URLs, or confidential client data. The repository is public.

## Geographic data

- Validate geographic data before using it.
- Never invent coordinates, bounding boxes, centres, or route geometries.
- Never present straight lines between locations as navigable walking or driving routes.
- Reject `[0, 0]` and other placeholder coordinates unless a dataset explicitly documents them.
- Keep stable identifiers so favourites, passport stamps, and deep links survive content updates.
- Treat unknown accessibility information as unknown.

## Accessibility and security

- Do not silently weaken accessibility or security controls.
- Keep semantic HTML, keyboard access, visible focus, labels, and non-map alternatives in view when changing UI.
- Do not remove required map attribution.
- Do not claim formal accessibility, security, or privacy certification because automated checks passed.
- If a change affects authentication, payments, personal data, or administrative access, stop and request a separate security review.

## Architecture and documentation

- Document architectural changes in `docs/` and add or update an ADR when a technology choice or trade-off changes.
- Keep the directory boundaries in `docs/architecture.md`.
- Prefer configuration, data, and reusable components over one-off client branches of core logic.
- Do not start a later implementation phase while the current phase still has unresolved critical security, data-integrity, or architecture issues.

## Testing

- Run the relevant tests for the change: typecheck, lint, unit tests, configuration validation, and a production build when those surfaces are affected.
- Never fabricate test results.
- Record actual failures and known limitations.
- Add or update tests when schemas, configuration rules, or validation behaviour change.

## Phase discipline

- Implement only the phase that has been assigned.
- At the end of a phase, update documentation and known limitations.
- Do not begin a later phase until the current phase is implemented and checked.
- Never commit secrets.
- Do not claim formal security, privacy, or accessibility certification.
- Do not collect names, emails, precise visitor location, or fingerprints in analytics.
- Label demonstration analytics as demonstration data.
- Export public datasets only when publication is authorised.
- Do not merge any pull request unless Eric asks.
- Do not cache map tiles unless the provider terms explicitly allow offline use.
- Keep the application cache separate from visitor passport and favourite data.
- Passport progress stays on the device. Do not require an account, email, or personal information.
- Do not claim GPS or static QR codes prove attendance.
- QR links must stay stable, human-readable, and free of secrets.
- Event times must respect the configured time zone, including daylight saving.

## Dependencies

- Check current official documentation and compatibility before adding or upgrading a package.
- Keep dependencies minimal.
- Do not add a map tile provider, analytics SDK, or hosted service without recording its attribution, privacy, and licensing terms.
