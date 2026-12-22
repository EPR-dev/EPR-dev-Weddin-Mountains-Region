export type AppRoute =
  | { name: "home" }
  | { name: "places" }
  | { name: "place"; id: string }
  | { name: "trails" }
  | { name: "trail"; id: string }
  | { name: "events" }
  | { name: "event"; id: string }
  | { name: "passport" }
  | { name: "passport-stamp"; slug: string }
  | { name: "favourites" }
  | { name: "offline" }
  | { name: "reports" }
  | { name: "health" }
  | { name: "section"; path: string }
  | { name: "not-found" };

const stableId = "[a-z][a-z0-9-]{1,63}";

export function parseRoute(pathname: string): AppRoute {
  const path = pathname.replace(/\/$/, "") || "/";

  if (path === "/") {
    return { name: "home" };
  }
  if (path === "/places") {
    return { name: "places" };
  }
  const place = new RegExp(`^/places/(${stableId})$`).exec(path);
  if (place?.[1]) {
    return { name: "place", id: place[1] };
  }
  if (path === "/trails" || path === "/trail") {
    return { name: "trails" };
  }
  const trail = new RegExp(`^/trails/(${stableId})$`).exec(path);
  if (trail?.[1]) {
    return { name: "trail", id: trail[1] };
  }
  if (path === "/events") {
    return { name: "events" };
  }
  const event = new RegExp(`^/events/(${stableId})$`).exec(path);
  if (event?.[1]) {
    return { name: "event", id: event[1] };
  }
  if (path === "/passport") {
    return { name: "passport" };
  }
  const stamp = new RegExp(`^/passport/stamps/(${stableId})$`).exec(path);
  if (stamp?.[1]) {
    return { name: "passport-stamp", slug: stamp[1] };
  }
  if (path === "/favourites") {
    return { name: "favourites" };
  }
  if (path === "/offline") {
    return { name: "offline" };
  }
  if (path === "/reports") {
    return { name: "reports" };
  }
  if (path === "/health") {
    return { name: "health" };
  }
  if (/^\/[a-z0-9-]+$/.test(path)) {
    return { name: "section", path };
  }
  return { name: "not-found" };
}
