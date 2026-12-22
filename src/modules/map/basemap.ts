import type { ProjectConfig } from "../../config/schema.ts";

export type BasemapDefinition = {
  tileUrl: string;
  attributionHtml: string;
  attributionText: string;
  maxZoom: number;
  developmentOnly: boolean;
};

export function attributionPlainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&copy;/g, "©")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

export function resolveBasemap(config: ProjectConfig): BasemapDefinition | null {
  if (
    !config.features.interactiveMap ||
    config.geography.status !== "verified" ||
    !config.map.tileUrl ||
    !config.map.attributionHtml
  ) {
    return null;
  }

  return {
    tileUrl: config.map.tileUrl,
    attributionHtml: config.map.attributionHtml,
    attributionText: attributionPlainText(config.map.attributionHtml),
    maxZoom: 19,
    developmentOnly: config.map.developmentOnly,
  };
}

export function hasRegionalGoogleMap(config: ProjectConfig): boolean {
  return (
    config.features.interactiveMap &&
    config.map.providerId === "google-maps" &&
    Boolean(config.map.regionalView) &&
    Boolean(config.map.attributionHtml)
  );
}

export function mapUnavailableReason(config: ProjectConfig): string | null {
  if (!config.features.interactiveMap) {
    return "The interactive map is turned off for this project. Use the location list to find places.";
  }
  if (hasRegionalGoogleMap(config)) {
    return null;
  }
  if (config.geography.status !== "verified") {
    return "The interactive map is unavailable until verified coordinates are supplied. Use the location list to find places.";
  }
  if (!config.map.tileUrl || !config.map.attributionHtml) {
    return "The interactive map needs a configured tile provider and visible attribution.";
  }
  return null;
}
