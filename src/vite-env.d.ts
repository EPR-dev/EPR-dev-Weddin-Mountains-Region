/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GOOGLE_MAPS_KEY?: string;
}

declare module "virtual:project-config" {
  import type { ProjectConfig } from "./config/schema.ts";
  const config: ProjectConfig;
  export default config;
}

declare module "virtual:project-locations" {
  import type { LocationCollection } from "./config/location-schema.ts";
  const locations: LocationCollection;
  export default locations;
}

declare module "virtual:project-trails" {
  import type { TrailCollection } from "./config/trail-schema.ts";
  const trails: TrailCollection;
  export default trails;
}

declare module "virtual:project-events" {
  import type { EventCollection } from "./config/event-schema.ts";
  const events: EventCollection;
  export default events;
}

declare module "virtual:project-passport" {
  import type { PassportCollection } from "./config/passport-schema.ts";
  const passport: PassportCollection;
  export default passport;
}
