# Release process

1. Keep earlier pull requests unmerged unless Eric asks.
2. Run validate, typecheck, lint, tests, production build, and the health check.
3. Review known limitations.
4. Deploy with the client's hosting config.
5. Record the deploy identifier and rollback owner.

A failed critical check must stop the release.
