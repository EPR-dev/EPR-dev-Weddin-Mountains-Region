# Troubleshooting

| Symptom | Check |
| --- | --- |
| Build fails with a configuration error | Read the named file and path in the error |
| Map is missing | Geography is unlocated or the map flag is off |
| Offline reload is blank | Confirm the service worker cached hashed assets and did not cache tiles |
| Deep link 404s on a host | Confirm SPA fallback is configured |
| Reports show unexpected counts | Local demonstration events include StrictMode and repeat visits |
| Health check fails | Rebuild, then inspect `health-check-report.json` |
