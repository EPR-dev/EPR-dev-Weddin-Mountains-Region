# Offline functionality

The production build includes a manifest and service worker. Visitors can download project content from `/offline` when offline downloads are enabled.

The application cache stores the shell and downloaded project files. Passport, favourite, and trail-progress records stay in `localStorage`.

Map tiles are not downloaded. If offline maps are unavailable, trail lists, downloaded stories, and passport functions remain usable.

Physical iOS Safari and Android Chrome testing is still required before a client pilot.
