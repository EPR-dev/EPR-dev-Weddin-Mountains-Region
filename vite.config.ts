import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import {
  loadAndValidateProject,
  resolveProjectConfigPath,
} from "./src/config/load-project.ts";

function projectConfigPlugin(): Plugin {
  const modules = {
    "virtual:project-config": "config",
    "virtual:project-locations": "locations",
    "virtual:project-trails": "trails",
    "virtual:project-events": "events",
    "virtual:project-passport": "passport",
  } as const;

  const loadActive = () => {
    const configPath = resolveProjectConfigPath(
      process.cwd(),
      process.env.LL_PROJECT_CONFIG,
    );
    return loadAndValidateProject(configPath);
  };

  return {
    name: "legend-layer-project-config",
    resolveId(id) {
      if (id in modules) {
        return `\0${id}`;
      }
      return undefined;
    },
    load(id) {
      const match = Object.entries(modules).find(
        ([moduleId]) => id === `\0${moduleId}`,
      );
      if (!match) {
        return undefined;
      }
      const key = match[1];
      return `export default ${JSON.stringify(loadActive()[key])};`;
    },
    buildStart() {
      loadActive();
    },
    configureServer() {
      loadActive();
    },
    generateBundle() {
      const project = loadActive();
      this.emitFile({
        type: "asset",
        fileName: "manifest.webmanifest",
        source: JSON.stringify(
          {
            name: project.config.project.name,
            short_name: project.config.project.name.slice(0, 12),
            description: project.config.project.description,
            start_url: "/",
            display: "standalone",
            background_color: project.config.branding.colours.background,
            theme_color: project.config.branding.colours.primary,
            lang: project.config.languages.default,
          },
          null,
          2,
        ),
      });
      this.emitFile({
        type: "asset",
        fileName: "health.json",
        source: JSON.stringify(
          {
            status: "ok",
            project: project.config.project.name,
            contentStatus: project.config.contentStatus,
            geography: project.config.geography.status,
            mapEnabled: project.config.features.interactiveMap,
          },
          null,
          2,
        ),
      });
      this.emitFile({
        type: "asset",
        fileName: "offline/project-data.json",
        source: JSON.stringify(
          {
            contentStatus: project.config.contentStatus,
            project: project.config.project,
            locations: project.locations,
            trails: project.trails,
            events: project.events,
            passport: project.passport,
          },
          null,
          2,
        ),
      });

      const base = project.config.project.websiteUrl.replace(/\/$/, "");
      const urls = [
        `${base}/`,
        ...project.locations.locations.map((location) => `${base}/places/${location.id}`),
        ...project.trails.trails.map((trail) => `${base}/trails/${trail.id}`),
        ...project.events.events.map((event) => `${base}/events/${event.id}`),
      ];
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map((url) => `  <url><loc>${url}</loc></url>`)
          .join("\n")}\n</urlset>\n`,
      });
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`,
      });

      for (const location of project.locations.locations) {
        this.emitFile({
          type: "asset",
          fileName: `places/${location.id}/index.html`,
          source: `<!doctype html><html lang="${project.config.languages.default}"><head><meta charset="UTF-8"><title>${location.name}</title><meta name="description" content="${location.description}"><link rel="canonical" href="${base}/places/${location.id}"><link rel="icon" href="/favicon.svg" type="image/svg+xml"></head><body><h1>${location.name}</h1><p>${location.description}</p><p>This listing is ${location.contentStatus}.</p><p><a href="/places/${location.id}">Open the interactive page</a></p></body></html>`,
        });
      }

      if (project.config.publication.authorised) {
        this.emitFile({
          type: "asset",
          fileName: "public-data/locations.json",
          source: JSON.stringify(project.locations, null, 2),
        });
        this.emitFile({
          type: "asset",
          fileName: "public-data/trails.json",
          source: JSON.stringify(project.trails, null, 2),
        });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), projectConfigPlugin()],
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "src"),
    },
  },
});
