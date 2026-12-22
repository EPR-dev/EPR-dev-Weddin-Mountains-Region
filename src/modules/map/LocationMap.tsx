import { useEffect, useMemo, useRef } from "react";
import type { LocationRecord } from "../../config/location-schema.ts";
import type { ProjectConfig } from "../../config/schema.ts";
import { resolveBasemap } from "./basemap.ts";

type LocationMapProps = {
  config: ProjectConfig;
  locations: LocationRecord[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function LocationMap({
  config,
  locations,
  selectedId,
  onSelect,
}: LocationMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);
  const onSelectRef = useRef(onSelect);
  const basemap = useMemo(() => resolveBasemap(config), [config]);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !basemap || config.geography.status !== "verified") {
      return;
    }

    let cancelled = false;
    let map: import("leaflet").Map | undefined;
    const geography = config.geography;

    void (async () => {
      const leaflet = await import("leaflet");
      const { MarkerClusterGroup } = await import("leaflet.markercluster");
      await import("leaflet/dist/leaflet.css");
      await import("leaflet.markercluster/dist/MarkerCluster.Default.css");
      const markerIcon2x = (await import("leaflet/dist/images/marker-icon-2x.png"))
        .default;
      const markerIcon = (await import("leaflet/dist/images/marker-icon.png")).default;
      const markerShadow = (await import("leaflet/dist/images/marker-shadow.png"))
        .default;

      if (cancelled || !containerRef.current) {
        return;
      }

      leaflet.Icon.Default.mergeOptions({
        iconRetinaUrl: markerIcon2x,
        iconUrl: markerIcon,
        shadowUrl: markerShadow,
      });

      const verified = locations.filter(
        (location) => location.geometryStatus === "verified" && location.coordinates,
      );

      map = leaflet.map(containerRef.current, {
        attributionControl: true,
      });
      mapRef.current = map;

      leaflet
        .tileLayer(basemap.tileUrl, {
          attribution: basemap.attributionHtml,
          maxZoom: basemap.maxZoom,
        })
        .addTo(map);

      const cluster = new MarkerClusterGroup();
      for (const location of verified) {
        if (!location.coordinates) {
          continue;
        }
        const selected = selectedId === location.id;
        const marker = leaflet.marker(
          [location.coordinates.latitude, location.coordinates.longitude],
          {
            title: location.name,
            alt: location.name,
            keyboard: true,
            icon: leaflet.divIcon({
              className: selected ? "category-marker selected" : "category-marker",
              html: `<span>${escapeHtml(location.category.slice(0, 1).toUpperCase())}</span>`,
              iconSize: [32, 32],
              iconAnchor: [16, 16],
            }),
          },
        );
        marker.bindPopup(escapeHtml(location.name));
        marker.on("click", () => {
          onSelectRef.current(location.id);
        });
        cluster.addLayer(marker);
      }
      map.addLayer(cluster as unknown as import("leaflet").Layer);

      const bounds = leaflet.latLngBounds([
        [geography.boundingBox.south, geography.boundingBox.west],
        [geography.boundingBox.north, geography.boundingBox.east],
      ]);
      map.fitBounds(bounds);
    })();

    return () => {
      cancelled = true;
      mapRef.current = null;
      map?.remove();
    };
  }, [basemap, config, locations, selectedId]);

  if (!basemap) {
    return null;
  }

  return (
    <div className="map-panel">
      <div className="map-toolbar">
        <button
          type="button"
          onClick={() => {
            const map = mapRef.current;
            if (!map || config.geography.status !== "verified") {
              return;
            }
            map.fitBounds([
              [config.geography.boundingBox.south, config.geography.boundingBox.west],
              [config.geography.boundingBox.north, config.geography.boundingBox.east],
            ]);
          }}
        >
          Reset map view
        </button>
      </div>
      <div
        ref={containerRef}
        className="map-canvas"
        role="region"
        aria-label="Interactive map of locations"
      />
      <p className="map-attribution">{basemap.attributionText}</p>
      {basemap.developmentOnly ? (
        <p className="muted">
          This basemap is configured for development only and is not a production
          default.
        </p>
      ) : null}
    </div>
  );
}
