import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import type { EventCollection } from "../config/event-schema.ts";
import type { LocationCollection } from "../config/location-schema.ts";
import type { PassportCollection } from "../config/passport-schema.ts";
import type { ProjectConfig } from "../config/schema.ts";
import type { TrailCollection } from "../config/trail-schema.ts";
import { parseRoute } from "../core/router.ts";
import { EventDetail, EventList } from "../modules/events/EventPages.tsx";
import { FavouritesPage } from "../modules/favourites/FavouritesPage.tsx";
import {
  readFavourites,
  toggleFavourite,
} from "../modules/favourites/favourites-store.ts";
import {
  hasRegionalGoogleMap,
  mapUnavailableReason,
} from "../modules/map/basemap.ts";
import { GoogleRegionalMap } from "../modules/map/GoogleRegionalMap.tsx";
import { MapPhotoHeader } from "../modules/map/MapPhotoHeader.tsx";
import { HealthPage } from "../modules/health/HealthPage.tsx";
import {
  PassportHome,
  PassportStampPage,
} from "../modules/passport/PassportPages.tsx";
import {
  collectStamp,
  readPassportProgress,
  resetPassportProgress,
  writePassportProgress,
  type PassportProgress,
} from "../modules/passport/passport-store.ts";
import { ReportsPage } from "../modules/analytics/ReportsPage.tsx";
import {
  readAnalyticsEvents,
  recordAnalyticsEvent,
} from "../modules/analytics/analytics-store.ts";
import { StructuredData } from "../modules/discoverability/StructuredData.tsx";
import {
  eventJsonLd,
  locationJsonLd,
  trailJsonLd,
} from "../modules/discoverability/structured-data.ts";
import { OfflinePage } from "../modules/offline/OfflinePage.tsx";
import { categoryPinStyle } from "../modules/map/category-pins.ts";
import {
  filterLocations,
  uniqueCategories,
  type AccessFilter,
} from "../modules/places/filter-locations.ts";
import { LocationCard } from "../modules/places/LocationCard.tsx";
import { LocationDetail } from "../modules/places/LocationDetail.tsx";
import {
  locationTown,
  townsPresentInListings,
} from "../modules/places/location-town.ts";
import { TrailDetail, TrailList } from "../modules/trails/TrailPages.tsx";
import {
  markTrailStop,
  readTrailProgress,
} from "../modules/trails/trail-progress.ts";

const LocationMap = lazy(async () => {
  const module = await import("../modules/map/LocationMap.tsx");
  return { default: module.LocationMap };
});

type VisitorAppProps = {
  config: ProjectConfig;
  locations: LocationCollection;
  trails: TrailCollection;
  events: EventCollection;
  passport: PassportCollection;
};

export function VisitorApp({
  config,
  locations,
  trails,
  events,
  passport,
}: VisitorAppProps) {
  const projectKey = config.project.websiteUrl;
  const [pathname, setPathname] = useState(window.location.pathname);
  const [query, setQuery] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [towns, setTowns] = useState<string[]>([]);
  const [accessFilters, setAccessFilters] = useState<AccessFilter[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [navOpen, setNavOpen] = useState(false);
  const [mapExpanded, setMapExpanded] = useState(false);
  const [eventDay, setEventDay] = useState("");
  const [favouriteIds, setFavouriteIds] = useState<string[]>(() =>
    readFavourites(projectKey),
  );
  const [passportProgress, setPassportProgress] = useState<PassportProgress>(() =>
    readPassportProgress(projectKey),
  );
  const [trailProgress, setTrailProgress] = useState<Record<string, string[]>>(() =>
    readTrailProgress(projectKey),
  );
  const analyticsEvents = readAnalyticsEvents(projectKey);

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
      setNavOpen(false);
    };
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  const route = parseRoute(pathname);
  const filtered = useMemo(
    () =>
      filterLocations(locations.locations, {
        query,
        categories,
        access: accessFilters,
        towns,
        guideTowns: config.map.guideTowns,
      }),
    [accessFilters, categories, config.map.guideTowns, locations.locations, query, towns],
  );
  const availableCategories = uniqueCategories(locations.locations);
  const availableTowns = townsPresentInListings(
    locations.locations,
    config.map.guideTowns ?? [],
  );
  const filtersActive =
    query.trim().length > 0 ||
    categories.length > 0 ||
    towns.length > 0 ||
    accessFilters.length > 0;
  const unavailable = mapUnavailableReason(config);
  const regionalGoogleMap = hasRegionalGoogleMap(config);
  const demonstration =
    config.contentStatus === "fictional" || config.contentStatus === "illustrative";
  const showDirectory =
    config.features.locationDirectory &&
    (route.name === "home" || route.name === "places");
  const timeZone = events.timeZone || config.timeZone;

  useEffect(() => {
    if (!config.features.analytics) {
      return;
    }
    if (route.name === "home") {
      recordAnalyticsEvent(projectKey, { type: "project-visit", path: "/" });
    }
    if (route.name === "place") {
      recordAnalyticsEvent(projectKey, {
        type: "location-view",
        path: `/places/${route.id}`,
        locationId: route.id,
      });
    }
    if (route.name === "trail") {
      recordAnalyticsEvent(projectKey, {
        type: "trail-start",
        path: `/trails/${route.id}`,
        trailId: route.id,
      });
    }
  }, [config.features.analytics, projectKey, route]);

  const selectedLocation =
    route.name === "place"
      ? locations.locations.find((location) => location.id === route.id)
      : undefined;
  const selectedTrail =
    route.name === "trail"
      ? trails.trails.find((trail) => trail.id === route.id)
      : undefined;
  const selectedEvent =
    route.name === "event"
      ? events.events.find((event) => event.id === route.id)
      : undefined;

  function navigate(path: string) {
    window.history.pushState({}, "", path);
    setPathname(path);
    setNavOpen(false);
    if (typeof window.scrollTo === "function") {
      try {
        window.scrollTo(0, 0);
      } catch {
        // jsdom does not implement scrollTo.
      }
    }
    const main = document.getElementById("main");
    if (main) {
      main.scrollTop = 0;
    }
    window.requestAnimationFrame(() => {
      document.getElementById("main")?.focus({ preventScroll: true });
      const nextMain = document.getElementById("main");
      if (nextMain) {
        nextMain.scrollTop = 0;
      }
      if (typeof window.scrollTo === "function") {
        try {
          window.scrollTo(0, 0);
        } catch {
          // jsdom does not implement scrollTo.
        }
      }
    });
  }

  function openLocation(id: string) {
    setSelectedId(id);
    navigate(`/places/${id}`);
  }

  function handleFavourite(id: string) {
    setFavouriteIds(toggleFavourite(projectKey, id));
  }

  const navItems = config.navigation.some((item) => item.href === "/places")
    ? config.navigation
    : [...config.navigation, { id: "places", label: "Places", href: "/places" }];

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div
        className={
          regionalGoogleMap
            ? mapExpanded
              ? "app-shell map-backed map-expanded"
              : "app-shell map-backed"
            : "app-shell"
        }
      >
        <header className="site-header">
          <div className="brand-lockup">
            <img
              className="brand-logo"
              src={config.branding.logoSrc}
              alt={config.branding.logoAlt}
            />
            <div>
              <p className="brand-organisation">{config.project.clientOrganisation}</p>
              <h1>{config.project.name}</h1>
            </div>
          </div>
          {regionalGoogleMap ? (
            <div className="viewport-toggle" role="group" aria-label="Map size">
              <button
                type="button"
                aria-pressed={mapExpanded}
                onClick={() => {
                  setMapExpanded(true);
                }}
              >
                Map
              </button>
              <button
                type="button"
                aria-pressed={!mapExpanded}
                onClick={() => {
                  setMapExpanded(false);
                }}
              >
                List
              </button>
            </div>
          ) : null}
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={navOpen}
            aria-controls="primary-nav"
            onClick={() => {
              setNavOpen((open) => !open);
            }}
          >
            Menu
          </button>
          <nav aria-label="Primary">
            <ul
              id="primary-nav"
              className={navOpen ? "nav-list open" : "nav-list"}
            >
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={
                      pathname === item.href ||
                      (item.href === "/places" && route.name === "place") ||
                      ((item.href === "/trails" || item.href === "/trail") &&
                        (route.name === "trails" || route.name === "trail")) ||
                      (item.href === "/events" &&
                        (route.name === "events" || route.name === "event")) ||
                      (item.href === "/passport" &&
                        (route.name === "passport" ||
                          route.name === "passport-stamp"))
                        ? "page"
                        : undefined
                    }
                    onClick={(event) => {
                      if (item.href.startsWith("/")) {
                        event.preventDefault();
                        navigate(item.href);
                      }
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <div className={regionalGoogleMap ? "guide-map-layout" : undefined}>
        <main
          id="main"
          tabIndex={-1}
          className={regionalGoogleMap ? "guide-panel" : undefined}
        >
          {demonstration ? (
            <p className="banner" role="status">
              Demonstration content is {config.contentStatus}. This is not a real
              client deployment, place, or event.
            </p>
          ) : null}

          {route.name === "health" ? <HealthPage /> : null}

          {route.name === "place" ? (
            selectedLocation ? (
              <>
              <StructuredData data={locationJsonLd(config, selectedLocation)} />
              <LocationDetail
                location={selectedLocation}
                town={locationTown(selectedLocation, config.map.guideTowns ?? [])}
                favourite={favouriteIds.includes(selectedLocation.id)}
                onNavigate={navigate}
                onToggleFavourite={
                  config.features.favourites ? handleFavourite : undefined
                }
              />
              </>
            ) : (
              <section className="card">
                <h2>Place not found</h2>
                <p>
                  No location matches this address.{" "}
                  <a
                    href="/places"
                    onClick={(event) => {
                      event.preventDefault();
                      navigate("/places");
                    }}
                  >
                    Return to the place list
                  </a>
                  .
                </p>
              </section>
            )
          ) : null}

          {(route.name === "trails" || route.name === "trail") &&
          !config.features.walkingTrails &&
          !config.features.drivingTrails ? (
            <section className="card">
              <h2>Trails unavailable</h2>
              <p>Trails are turned off for this project.</p>
            </section>
          ) : null}

          {route.name === "trails" &&
          (config.features.walkingTrails || config.features.drivingTrails) ? (
            <TrailList
              trails={trails.trails.filter((trail) => {
                if (trail.travelMode === "walking") {
                  return config.features.walkingTrails;
                }
                if (trail.travelMode === "driving") {
                  return config.features.drivingTrails;
                }
                return (
                  config.features.walkingTrails || config.features.drivingTrails
                );
              })}
              onNavigate={navigate}
            />
          ) : null}

          {route.name === "trail" &&
          (config.features.walkingTrails || config.features.drivingTrails) ? (
            selectedTrail ? (
              <>
              <StructuredData data={trailJsonLd(config, selectedTrail)} />
              <TrailDetail
                trail={selectedTrail}
                locations={locations.locations}
                completedStopIds={trailProgress[selectedTrail.id] ?? []}
                onNavigate={navigate}
                onCompleteStop={(locationId) => {
                  setTrailProgress(
                    markTrailStop(projectKey, selectedTrail.id, locationId),
                  );
                }}
              />
              </>
            ) : (
              <section className="card">
                <h2>Trail not found</h2>
              </section>
            )
          ) : null}

          {(route.name === "events" || route.name === "event") &&
          !config.features.events ? (
            <section className="card">
              <h2>Events unavailable</h2>
              <p>Events are turned off for this project.</p>
            </section>
          ) : null}

          {route.name === "events" && config.features.events ? (
            <EventList
              events={events.events}
              timeZone={timeZone}
              selectedDay={eventDay}
              onDayChange={setEventDay}
              onNavigate={navigate}
            />
          ) : null}

          {route.name === "event" && config.features.events ? (
            selectedEvent ? (
              <>
              <StructuredData data={eventJsonLd(config, selectedEvent)} />
              <EventDetail
                event={selectedEvent}
                timeZone={timeZone}
                onNavigate={navigate}
              />
              </>
            ) : (
              <section className="card">
                <h2>Event not found</h2>
              </section>
            )
          ) : null}

          {(route.name === "passport" || route.name === "passport-stamp") &&
          !config.features.digitalPassport ? (
            <section className="card">
              <h2>Passport unavailable</h2>
              <p>The digital passport is turned off for this project.</p>
            </section>
          ) : null}

          {route.name === "passport" && config.features.digitalPassport ? (
            <PassportHome
              passport={passport}
              progress={passportProgress}
              timeZone={config.timeZone}
              gpsEnabled={config.features.gpsLocation}
              onNavigate={navigate}
              onReset={() => {
                setPassportProgress(resetPassportProgress(projectKey));
              }}
              onExport={() => {
                const blob = new Blob(
                  [JSON.stringify(passportProgress, null, 2)],
                  { type: "application/json" },
                );
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = "passport-progress.json";
                link.click();
                URL.revokeObjectURL(url);
              }}
              onImport={(raw) => {
                try {
                  const parsed = JSON.parse(raw) as PassportProgress;
                  if (!parsed || typeof parsed !== "object" || !parsed.campaigns) {
                    return;
                  }
                  const campaigns: Record<string, string[]> = {};
                  for (const [campaignId, stampIds] of Object.entries(
                    parsed.campaigns,
                  )) {
                    if (
                      Array.isArray(stampIds) &&
                      stampIds.every((stampId) => typeof stampId === "string")
                    ) {
                      campaigns[campaignId] = stampIds;
                    }
                  }
                  const next = { campaigns };
                  writePassportProgress(projectKey, next);
                  setPassportProgress(next);
                } catch {
                  // Ignore invalid import text. No personal information is required.
                }
              }}
              onCollect={(campaignId, stampId) => {
                setPassportProgress(collectStamp(projectKey, campaignId, stampId));
              }}
            />
          ) : null}

          {route.name === "passport-stamp" && config.features.digitalPassport ? (
            <PassportStampPage
              passport={passport}
              slug={route.slug}
              progress={passportProgress}
              timeZone={config.timeZone}
              onCollect={(campaignId, stampId) => {
                setPassportProgress(collectStamp(projectKey, campaignId, stampId));
              }}
              onNavigate={navigate}
            />
          ) : null}

          {route.name === "favourites" && !config.features.favourites ? (
            <section className="card">
              <h2>Favourites unavailable</h2>
              <p>Favourites are turned off for this project.</p>
            </section>
          ) : null}

          {route.name === "favourites" && config.features.favourites ? (
            <FavouritesPage
              locations={locations.locations}
              favouriteIds={favouriteIds}
              onNavigate={navigate}
            />
          ) : null}

          {route.name === "offline" && config.features.offlineDownloads ? (
            <OfflinePage
              mapsOfflineAvailable={
                config.offline.allowBasemapDownload &&
                config.map.offlineTilesPermitted
              }
            />
          ) : null}

          {route.name === "reports" && config.features.analytics ? (
            <ReportsPage
              events={analyticsEvents}
              demonstration={demonstration}
            />
          ) : null}

          {route.name === "reports" && !config.features.analytics ? (
            <section className="card">
              <h2>Reports unavailable</h2>
              <p>Analytics are turned off for this project.</p>
            </section>
          ) : null}

          {route.name === "offline" && !config.features.offlineDownloads ? (
            <section className="card">
              <h2>Offline downloads unavailable</h2>
              <p>Offline downloads are turned off for this project.</p>
            </section>
          ) : null}

          {route.name === "section" || route.name === "not-found" ? (
            <section className="card">
              <h2>Section unavailable</h2>
              <p>
                This address is not part of the current visitor experience. Use
                Places to find locations.
              </p>
              <p>
                <a
                  href="/places"
                  onClick={(event) => {
                    event.preventDefault();
                    navigate("/places");
                  }}
                >
                  Go to places
                </a>
              </p>
            </section>
          ) : null}

          {showDirectory ? (
            <>
              <section className="guide-finder" aria-labelledby="find-heading">
                <h2 id="find-heading">Find a place</h2>
                <p>{config.project.description}</p>
                {availableTowns.length > 0 ? (
                  <div className="chip-row" role="group" aria-label="Towns">
                    <button
                      type="button"
                      className={towns.length === 0 ? "filter-chip selected" : "filter-chip"}
                      aria-pressed={towns.length === 0}
                      onClick={() => {
                        setTowns([]);
                      }}
                    >
                      All towns
                    </button>
                    {availableTowns.map((town) => (
                      <button
                        key={town}
                        type="button"
                        className={
                          towns.includes(town) ? "filter-chip selected" : "filter-chip"
                        }
                        aria-pressed={towns.includes(town)}
                        aria-label={town}
                        onClick={() => {
                          setTowns((current) =>
                            current.includes(town)
                              ? current.filter((value) => value !== town)
                              : [...current, town],
                          );
                        }}
                      >
                        {town}
                      </button>
                    ))}
                  </div>
                ) : null}
                {config.features.categoryFilters ? (
                  <div className="chip-row" role="group" aria-label="Categories">
                    <button
                      type="button"
                      className={
                        categories.length === 0 ? "filter-chip selected" : "filter-chip"
                      }
                      aria-pressed={categories.length === 0}
                      onClick={() => {
                        setCategories([]);
                      }}
                    >
                      All
                    </button>
                    {availableCategories.map((category) => {
                      const style = categoryPinStyle(config, category);
                      const selected = categories.includes(category);
                      return (
                        <button
                          key={category}
                          type="button"
                          className={selected ? "filter-chip selected" : "filter-chip"}
                          aria-pressed={selected}
                          aria-label={category}
                          style={
                            selected
                              ? {
                                  background: style.colour,
                                  borderColor: style.colour,
                                  color: "#fff",
                                }
                              : {
                                  borderColor: `color-mix(in srgb, ${style.colour} 55%, transparent)`,
                                }
                          }
                          onClick={() => {
                            setCategories((current) =>
                              current.includes(category)
                                ? current.filter((value) => value !== category)
                                : [...current, category],
                            );
                          }}
                        >
                          <span
                            className="filter-chip-swatch"
                            style={{ background: style.colour }}
                            aria-hidden="true"
                          >
                            {style.emoji}
                          </span>
                          {category}
                        </button>
                      );
                    })}
                  </div>
                ) : null}
                {config.features.search ? (
                  <p>
                    <label htmlFor="place-search">Search places</label>
                    <input
                      id="place-search"
                      type="search"
                      value={query}
                      onChange={(event) => {
                        setQuery(event.target.value);
                      }}
                    />
                  </p>
                ) : null}
                {config.features.accessibilityFilters ? (
                  <fieldset>
                    <legend>Access information</legend>
                    {(
                      [
                        ["wheelchairAccess", "Wheelchair access: yes"],
                        ["accessibleParking", "Accessible parking: yes"],
                        ["accessibleToilets", "Accessible toilets: yes"],
                      ] as const
                    ).map(([field, label]) => (
                      <label key={field} className="filter-option">
                        <input
                          type="checkbox"
                          checked={accessFilters.includes(field)}
                          onChange={(event) => {
                            setAccessFilters((current) =>
                              event.target.checked
                                ? [...current, field]
                                : current.filter((value) => value !== field),
                            );
                          }}
                        />
                        {label}
                      </label>
                    ))}
                    <p className="muted">
                      Unknown access information is not treated as accessible.
                    </p>
                  </fieldset>
                ) : null}
                {filtersActive ? (
                  <p>
                    <button
                      type="button"
                      className="text-button"
                      onClick={() => {
                        setQuery("");
                        setCategories([]);
                        setTowns([]);
                        setAccessFilters([]);
                      }}
                    >
                      Clear filters
                    </button>
                  </p>
                ) : null}
                {regionalGoogleMap ? (
                  <p className="muted">
                    Place pins use coordinates returned by Google Maps. Each
                    category chip is also the pin key. Search, town chips, and
                    category chips change which pins appear. Listings that could
                    not be matched stay off the map.
                  </p>
                ) : null}
              </section>

              {regionalGoogleMap ? null : (
                <section className="mapping-area" aria-label="Mapping">
                  <MapPhotoHeader photo={config.map.headerPhoto} />
                  {unavailable ? (
                    <p className="banner" role="status">
                      {unavailable}
                    </p>
                  ) : (
                    <Suspense fallback={<p>Loading map.</p>}>
                      <LocationMap
                        config={config}
                        locations={filtered}
                        selectedId={selectedId}
                        onSelect={openLocation}
                      />
                    </Suspense>
                  )}
                </section>
              )}

              <section aria-labelledby="list-heading">
                <h2 id="list-heading">Location list</h2>
                <p className="muted">
                  {filtered.length} place{filtered.length === 1 ? "" : "s"} shown.
                  This list is the non-map way to find places.
                </p>
                {filtered.length === 0 ? (
                  <p>No places match the current search or filters.</p>
                ) : (
                  <div className="location-list">
                    {filtered.map((location) => (
                      <LocationCard
                        key={location.id}
                        location={location}
                        town={locationTown(location, config.map.guideTowns ?? [])}
                        selected={selectedId === location.id}
                        favourite={favouriteIds.includes(location.id)}
                        onSelect={openLocation}
                        onToggleFavourite={
                          config.features.favourites ? handleFavourite : undefined
                        }
                      />
                    ))}
                  </div>
                )}
              </section>
            </>
          ) : null}

          {!config.features.locationDirectory &&
          (route.name === "home" || route.name === "places") ? (
            <section className="card">
              <h2>Location directory unavailable</h2>
              <p>The location directory is turned off for this project.</p>
            </section>
          ) : null}
        </main>
        {regionalGoogleMap ? (
          <GoogleRegionalMap
            config={config}
            locations={filtered}
            selectedId={selectedId}
            onSelect={openLocation}
          />
        ) : null}
        </div>
      </div>
    </>
  );
}
