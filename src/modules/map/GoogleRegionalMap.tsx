import { useEffect, useMemo, useRef, useState } from "react";
import type { LocationRecord } from "../../config/location-schema.ts";
import type { ProjectConfig } from "../../config/schema.ts";
import { categoryPinIconUrl, categoryPinStyle } from "./category-pins.ts";
import { clusterProjectedPins, clusterRadiusForZoom } from "./cluster-pins.ts";
import {
  googleMapsEmbedUrl,
  googleMapsOpenUrl,
  readGoogleMapsKey,
} from "./google-maps.ts";
import {
  isOnScreen,
  pixelToLatLng,
  projectToPixel,
  type MapCamera,
} from "./google-projection.ts";

type GoogleRegionalMapProps = {
  config: ProjectConfig;
  locations: LocationRecord[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

type GoogleMapsNamespace = {
  Map: new (
    element: HTMLElement,
    options: Record<string, unknown>,
  ) => {
    setCenter: (value: { lat: number; lng: number }) => void;
    setZoom: (value: number) => void;
  };
  Marker: new (options: Record<string, unknown>) => {
    addListener: (event: string, handler: () => void) => void;
    setMap: (map: unknown) => void;
  };
  Size: new (width: number, height: number) => unknown;
  Point: new (x: number, y: number) => unknown;
};

declare global {
  interface Window {
    google?: { maps?: GoogleMapsNamespace };
    __weddinGoogleMapsPromise?: Promise<GoogleMapsNamespace>;
  }
}

function loadGoogleMaps(apiKey: string): Promise<GoogleMapsNamespace> {
  if (window.google?.maps) {
    return Promise.resolve(window.google.maps);
  }
  if (!window.__weddinGoogleMapsPromise) {
    window.__weddinGoogleMapsPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}`;
      script.async = true;
      script.onload = () => {
        if (window.google?.maps) {
          resolve(window.google.maps);
          return;
        }
        reject(new Error("Google Maps JavaScript API loaded without a maps namespace."));
      };
      script.onerror = () => {
        reject(new Error("Google Maps JavaScript API failed to load."));
      };
      document.head.appendChild(script);
    });
  }
  return window.__weddinGoogleMapsPromise;
}

function verifiedPins(locations: LocationRecord[]): LocationRecord[] {
  return locations.filter(
    (location) => location.geometryStatus === "verified" && location.coordinates,
  );
}

export function GoogleRegionalMap({
  config,
  locations,
  selectedId,
  onSelect,
}: GoogleRegionalMapProps) {
  const view = config.map.regionalView;
  const apiKey = readGoogleMapsKey();
  const pins = useMemo(() => verifiedPins(locations), [locations]);
  const mapNodeRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [camera, setCamera] = useState<MapCamera | null>(
    view
      ? { latitude: view.latitude, longitude: view.longitude, zoom: view.zoom }
      : null,
  );
  const [stageSize, setStageSize] = useState({ width: 0, height: 0 });
  const [jsReady, setJsReady] = useState(false);
  const [jsFailed, setJsFailed] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }
    const update = () => {
      setStageSize({ width: stage.clientWidth, height: stage.clientHeight });
    };
    update();
    if (typeof ResizeObserver === "undefined") {
      return;
    }
    const observer = new ResizeObserver(update);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!apiKey || !view || !mapNodeRef.current) {
      return;
    }
    let cancelled = false;
    const markers: Array<{ setMap: (map: unknown) => void }> = [];

    void loadGoogleMaps(apiKey)
      .then((maps) => {
        if (cancelled || !mapNodeRef.current) {
          return;
        }
        const map = new maps.Map(mapNodeRef.current, {
          center: { lat: view.latitude, lng: view.longitude },
          zoom: view.zoom,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true,
        });
        for (const location of pins) {
          if (!location.coordinates) {
            continue;
          }
          const style = categoryPinStyle(config, location.category);
          const marker = new maps.Marker({
            map,
            position: {
              lat: location.coordinates.latitude,
              lng: location.coordinates.longitude,
            },
            title: `${location.name}, ${location.category}`,
            icon: {
              url: categoryPinIconUrl(style),
              scaledSize: new maps.Size(36, 44),
              anchor: new maps.Point(18, 44),
            },
          });
          marker.addListener("click", () => {
            onSelect(location.id);
          });
          markers.push(marker);
        }
        setJsReady(true);
      })
      .catch(() => {
        if (!cancelled) {
          setJsFailed(true);
        }
      });

    return () => {
      cancelled = true;
      for (const marker of markers) {
        marker.setMap(null);
      }
    };
  }, [apiKey, config, onSelect, pins, view]);

  if (!view || !camera) {
    return null;
  }

  const embedUrl = googleMapsEmbedUrl(
    { ...view, latitude: camera.latitude, longitude: camera.longitude, zoom: camera.zoom },
    apiKey && jsFailed ? apiKey : "",
  );
  const openUrl = googleMapsOpenUrl(view);
  const useJsMap = Boolean(apiKey) && !jsFailed;
  const showProjectedPins = !useJsMap && stageSize.width > 0 && stageSize.height > 0;
  const projected = showProjectedPins
    ? pins.flatMap((location) => {
        if (!location.coordinates) {
          return [];
        }
        const point = projectToPixel(
          location.coordinates.latitude,
          location.coordinates.longitude,
          camera,
          stageSize.width,
          stageSize.height,
        );
        if (!isOnScreen(point, stageSize.width, stageSize.height)) {
          return [];
        }
        return [{ id: location.id, x: point.x, y: point.y, location }];
      })
    : [];
  const clusters = clusterProjectedPins(
    projected.map((pin) => ({ id: pin.id, x: pin.x, y: pin.y })),
    clusterRadiusForZoom(camera.zoom),
  );
  const pinById = new Map(projected.map((pin) => [pin.id, pin]));

  function zoomBy(delta: number) {
    setCamera((current) =>
      current
        ? {
            ...current,
            zoom: Math.min(Math.max(current.zoom + delta, 6), 18),
          }
        : current,
    );
  }

  return (
    <section className="google-regional-map" aria-label="Regional map">
      <div className="google-map-stage" ref={stageRef}>
        {useJsMap ? (
          <div
            ref={mapNodeRef}
            className="google-map-frame"
            role="region"
            aria-label={`Google map of ${config.project.region}`}
          />
        ) : (
          <iframe
            className="google-map-frame"
            title={`Google map of ${config.project.region}`}
            src={embedUrl}
            loading="eager"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}
        {clusters.map((cluster) => {
          if (cluster.memberIds.length > 1) {
            return (
              <button
                key={cluster.id}
                type="button"
                className="google-map-cluster"
                style={{ left: `${cluster.x}px`, top: `${cluster.y}px` }}
                aria-label={`${cluster.memberIds.length} places clustered. Zoom in to separate them.`}
                onClick={() => {
                  const next = pixelToLatLng(
                    cluster.x,
                    cluster.y,
                    camera,
                    stageSize.width,
                    stageSize.height,
                  );
                  setCamera({
                    latitude: next.latitude,
                    longitude: next.longitude,
                    zoom: Math.min(camera.zoom + 2, 18),
                  });
                }}
              >
                {cluster.memberIds.length}
              </button>
            );
          }

          const pin = pinById.get(cluster.memberIds[0] ?? "");
          if (!pin) {
            return null;
          }
          const style = categoryPinStyle(config, pin.location.category);
          return (
            <button
              key={pin.id}
              type="button"
              className={
                selectedId === pin.location.id
                  ? "google-map-pin selected"
                  : "google-map-pin"
              }
              data-category={pin.location.category}
              style={{
                left: `${pin.x}px`,
                top: `${pin.y}px`,
                background: style.colour,
              }}
              aria-label={`${pin.location.name}, ${pin.location.category}`}
              onClick={() => {
                onSelect(pin.location.id);
              }}
            >
              <span className="google-map-pin-emoji" aria-hidden="true">
                {style.emoji}
              </span>
            </button>
          );
        })}
      </div>
      <div className="google-map-zoom">
        <button
          type="button"
          aria-label="Zoom in"
          onClick={() => {
            zoomBy(1);
          }}
        >
          +
        </button>
        <button
          type="button"
          aria-label="Zoom out"
          onClick={() => {
            zoomBy(-1);
          }}
        >
          −
        </button>
        <button
          type="button"
          className="google-map-reset"
          onClick={() => {
            setCamera({
              latitude: view.latitude,
              longitude: view.longitude,
              zoom: view.zoom,
            });
          }}
        >
          Reset
        </button>
      </div>
      <p className="map-caption">
        {pins.length} place pin{pins.length === 1 ? "" : "s"} from Google Maps.{" "}
        <a href={openUrl} rel="noreferrer">
          Open this view in Google Maps
        </a>
        . {config.map.attributionHtml}
        {apiKey && !jsFailed && !jsReady
          ? " Loading the Google Maps JavaScript API."
          : null}
        {apiKey && jsFailed
          ? " The Maps JavaScript API did not load, so the embed map is shown instead."
          : null}
      </p>
    </section>
  );
}
