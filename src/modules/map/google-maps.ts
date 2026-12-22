import type { ProjectConfig } from "../../config/schema.ts";

export type RegionalGoogleView = NonNullable<ProjectConfig["map"]["regionalView"]>;

export function readGoogleMapsKey(
  env: { VITE_GOOGLE_MAPS_KEY?: string } = import.meta.env,
): string {
  return String(env.VITE_GOOGLE_MAPS_KEY ?? "").trim();
}

export function googleMapsOpenUrl(view: RegionalGoogleView): string {
  return `https://www.google.com/maps/@${view.latitude},${view.longitude},${view.zoom}z`;
}

export function googleMapsEmbedUrl(
  view: RegionalGoogleView,
  apiKey: string,
): string {
  if (apiKey) {
    const params = new URLSearchParams({
      key: apiKey,
      center: `${view.latitude},${view.longitude}`,
      zoom: String(view.zoom),
      maptype: "roadmap",
    });
    return `https://www.google.com/maps/embed/v1/view?${params.toString()}`;
  }

  const params = new URLSearchParams({
    ll: `${view.latitude},${view.longitude}`,
    z: String(view.zoom),
    t: "m",
    output: "embed",
    hl: "en",
  });
  return `https://maps.google.com/maps?${params.toString()}`;
}
