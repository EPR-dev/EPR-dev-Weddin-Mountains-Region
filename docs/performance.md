# Performance notes

The map module is lazy-loaded so Leaflet stays out of the initial bundle while maps are off.

Record actual production bundle sizes from `npm run build`. Do not treat a desktop score as the only measure of mobile usability.

Lighthouse goals from the brief remain targets, not claimed results, unless a Lighthouse run is recorded in the phase results.

A local Lighthouse run against `http://127.0.0.1:4178/` on 21 December 2026 used the default mobile form factor and simulated throttling. Recorded scores were performance 100 and accessibility 100, with Largest Contentful Paint 0.8 s and Cumulative Layout Shift 0.037. Interaction to Next Paint was not available from that run. These laboratory scores are not field measurements and are not an accessibility certification.
