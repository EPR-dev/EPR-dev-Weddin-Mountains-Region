import * as z from "zod";
import { STABLE_ID_PATTERN } from "../types/ids.ts";

export const contentStatusSchema = z.enum([
  "fictional",
  "illustrative",
  "client-supplied",
]);

export const geometryStatusSchema = z.enum(["verified", "unlocated"]);

export const stableIdSchema = z
  .string()
  .regex(
    STABLE_ID_PATTERN,
    "Stable IDs must be lowercase kebab-case, start with a letter, and be 2 to 64 characters.",
  );

export const isoDateSchema = z.iso.date();

export const httpsOrRootPathSchema = z.union([
  z.url({ protocol: /^https$/ }),
  z.string().regex(/^\/[A-Za-z0-9._~!$&'()*+,;=:@%/-]*$/, "Use an https URL or a root-relative path."),
]);

export const hexColourSchema = z
  .string()
  .regex(/^#[0-9A-Fa-f]{6}$/, "Colours must be six-digit hex values such as #1F5C45.");

export const languageTagSchema = z
  .string()
  .regex(/^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$/, "Use a BCP 47 language tag such as en-AU.");

export const timeZoneSchema = z
  .string()
  .min(1)
  .refine((value) => {
    try {
      Intl.DateTimeFormat("en-AU", { timeZone: value });
      return true;
    } catch {
      return false;
    }
  }, "Use a valid IANA time zone such as Australia/Sydney.");

export const coordinatesSchema = z
  .strictObject({
    longitude: z.number().gte(-180).lte(180),
    latitude: z.number().gte(-90).lte(90),
  })
  .superRefine((value, ctx) => {
    if (value.longitude === 0 && value.latitude === 0) {
      ctx.addIssue({
        code: "custom",
        message:
          "Coordinates 0,0 are rejected. Supply verified coordinates from a dataset; do not use a placeholder.",
      });
    }
  });

export const boundingBoxSchema = z
  .strictObject({
    west: z.number().gte(-180).lte(180),
    south: z.number().gte(-90).lte(90),
    east: z.number().gte(-180).lte(180),
    north: z.number().gte(-90).lte(90),
  })
  .superRefine((value, ctx) => {
    if (value.west >= value.east) {
      ctx.addIssue({
        code: "custom",
        path: ["east"],
        message: "Bounding box east must be greater than west.",
      });
    }
    if (value.south >= value.north) {
      ctx.addIssue({
        code: "custom",
        path: ["north"],
        message: "Bounding box north must be greater than south.",
      });
    }
  });

export const unlocatedGeographySchema = z.strictObject({
  status: z.literal("unlocated"),
  reason: z.string().min(1, "Explain why geography is unlocated."),
});

export const verifiedGeographySchema = z.strictObject({
  status: z.literal("verified"),
  boundingBox: boundingBoxSchema,
  defaultCentre: coordinatesSchema,
  defaultZoom: z.number().int().gte(0).lte(22),
  source: z.string().min(1, "Name the dataset that supplied these coordinates."),
});

export const geographySchema = z.discriminatedUnion("status", [
  unlocatedGeographySchema,
  verifiedGeographySchema,
]);

export const featureFlagsSchema = z.strictObject({
  interactiveMap: z.boolean(),
  locationDirectory: z.boolean(),
  categoryFilters: z.boolean(),
  gpsLocation: z.boolean(),
  search: z.boolean(),
  digitalPassport: z.boolean(),
  walkingTrails: z.boolean(),
  drivingTrails: z.boolean(),
  events: z.boolean(),
  workshops: z.boolean(),
  itineraryBuilder: z.boolean(),
  qrCodes: z.boolean(),
  offlineDownloads: z.boolean(),
  storytelling: z.boolean(),
  analytics: z.boolean(),
  multilingual: z.boolean(),
  externalBookingLinks: z.boolean(),
  favourites: z.boolean(),
  accessibilityFilters: z.boolean(),
});

export const projectConfigSchema = z
  .strictObject({
    schemaVersion: z.literal(1),
    contentStatus: contentStatusSchema,
    project: z.strictObject({
      name: z.string().min(1),
      clientOrganisation: z.string().min(1),
      type: z.enum([
        "heritage-trail",
        "festival",
        "tourism-destination",
        "conservation",
        "other",
      ]),
      websiteUrl: z.url({ protocol: /^https$/ }),
      description: z.string().min(1),
      region: z.string().min(1),
    }),
    geography: geographySchema,
    languages: z.strictObject({
      supported: z.array(languageTagSchema).min(1),
      default: languageTagSchema,
    }),
    timeZone: timeZoneSchema,
    branding: z.strictObject({
      guide: z.strictObject({
        title: z.string().min(1),
        organisation: z.string().min(1),
        version: z.string().min(1).nullable(),
        notes: z.string().min(1).nullable(),
      }),
      logoSrc: httpsOrRootPathSchema,
      logoAlt: z.string().min(1),
      colours: z.strictObject({
        background: hexColourSchema,
        surface: hexColourSchema,
        text: hexColourSchema,
        mutedText: hexColourSchema,
        primary: hexColourSchema,
        primaryText: hexColourSchema,
        secondary: hexColourSchema,
        accent: hexColourSchema,
        focus: hexColourSchema,
        danger: hexColourSchema,
      }),
      typography: z.strictObject({
        headingFamily: z.string().min(1),
        bodyFamily: z.string().min(1),
        fontStylesheet: z
          .string()
          .regex(
            /^\/[A-Za-z0-9._~!$&'()*+,;=:@%/-]+$/,
            "Font stylesheets must be a root-relative file in this project, or null.",
          )
          .nullable(),
      }),
      radius: z.string().min(1),
    }),
    contact: z.strictObject({
      email: z.email(),
      phone: z.string().min(1).nullable(),
      address: z.string().min(1).nullable(),
    }),
    map: z.strictObject({
      providerId: z.string().min(1),
      displayName: z.string().min(1),
      tileUrl: z.string().min(1).nullable(),
      attributionHtml: z.string().min(1).nullable(),
      attributionRequired: z.boolean(),
      offlineTilesPermitted: z.boolean(),
      developmentOnly: z.boolean(),
      regionalView: z
        .strictObject({
          latitude: z.number().gte(-90).lte(90),
          longitude: z.number().gte(-180).lte(180),
          zoom: z.number().int().gte(0).lte(21),
          source: z
            .string()
            .min(1, "Name the published source for the regional map centre and zoom."),
        })
        .superRefine((value, ctx) => {
          if (value.longitude === 0 && value.latitude === 0) {
            ctx.addIssue({
              code: "custom",
              message:
                "Coordinates 0,0 are rejected. Supply a published regional centre; do not use a placeholder.",
            });
          }
        })
        .nullable()
        .optional(),
      categoryPins: z
        .record(
          z.string().min(1),
          z.strictObject({
            colour: hexColourSchema,
            emoji: z.string().min(1).max(8),
          }),
        )
        .optional(),
      guideTowns: z.array(z.string().min(1)).optional(),
      headerPhoto: z.discriminatedUnion("status", [
        z.strictObject({
          status: z.literal("supplied"),
          src: httpsOrRootPathSchema,
          alt: z.string().min(1),
          credit: z.string().min(1),
        }),
        z.strictObject({
          status: z.literal("missing"),
          reason: z.string().min(1),
        }),
      ]),
    }),
    navigation: z
      .array(
        z.strictObject({
          id: stableIdSchema,
          label: z.string().min(1),
          href: z.string().min(1),
        }),
      )
      .min(1),
    features: featureFlagsSchema,
    analytics: z.strictObject({
      enabled: z.boolean(),
      providerId: z.string().min(1),
    }),
    offline: z.strictObject({
      enabled: z.boolean(),
      cacheAppShell: z.boolean(),
      allowBasemapDownload: z.boolean(),
    }),
    privacy: z.strictObject({
      collectPersonalInformation: z.boolean(),
      requireAccount: z.boolean(),
      storePreciseVisitorLocation: z.boolean(),
    }),
    publication: z.strictObject({
      authorised: z.boolean(),
    }),
    search: z.strictObject({
      title: z.string().min(1),
      description: z.string().min(1),
    }),
    social: z.strictObject({
      title: z.string().min(1),
      description: z.string().min(1),
      imageSrc: httpsOrRootPathSchema.nullable(),
    }),
    accessibility: z.strictObject({
      statement: z.string().min(1),
      contactEmail: z.email(),
    }),
    data: z.strictObject({
      locations: z.string().min(1),
      trails: z.string().min(1),
      events: z.string().min(1),
      passport: z.string().min(1),
    }),
  })
  .superRefine((config, ctx) => {
    if (!config.languages.supported.includes(config.languages.default)) {
      ctx.addIssue({
        code: "custom",
        path: ["languages", "default"],
        message: "Default language must be listed in supported languages.",
      });
    }

    if (config.features.multilingual && config.languages.supported.length < 2) {
      ctx.addIssue({
        code: "custom",
        path: ["features", "multilingual"],
        message: "Multilingual content needs at least two supported languages.",
      });
    }

    const regionalGoogleView =
      config.map.providerId === "google-maps" && Boolean(config.map.regionalView);

    if (config.geography.status === "unlocated") {
      if (config.features.interactiveMap && !regionalGoogleView) {
        ctx.addIssue({
          code: "custom",
          path: ["features", "interactiveMap"],
          message:
            "Interactive map cannot be enabled while geography is unlocated. Supply verified coordinates first.",
        });
      }
      if (config.features.gpsLocation) {
        ctx.addIssue({
          code: "custom",
          path: ["features", "gpsLocation"],
          message:
            "GPS location cannot be enabled while geography is unlocated.",
        });
      }
    }

    if (config.features.interactiveMap && config.map.providerId === "none") {
      ctx.addIssue({
        code: "custom",
        path: ["map", "providerId"],
        message: "Interactive map requires a map provider.",
      });
    }

    if (config.map.providerId === "google-maps") {
      if (!config.map.regionalView) {
        ctx.addIssue({
          code: "custom",
          path: ["map", "regionalView"],
          message:
            "Google Maps requires a published regional centre, zoom, and source citation.",
        });
      }
      if (!config.map.attributionHtml) {
        ctx.addIssue({
          code: "custom",
          path: ["map", "attributionHtml"],
          message: "Google Maps requires visible attribution HTML.",
        });
      }
      if (!config.map.attributionRequired) {
        ctx.addIssue({
          code: "custom",
          path: ["map", "attributionRequired"],
          message: "Attribution must remain required for Google Maps.",
        });
      }
      if (config.map.offlineTilesPermitted || config.offline.allowBasemapDownload) {
        ctx.addIssue({
          code: "custom",
          path: ["offline", "allowBasemapDownload"],
          message: "Google Maps tiles must not be offered as an offline basemap.",
        });
      }
    }

    if (config.map.tileUrl && !config.map.attributionHtml) {
      ctx.addIssue({
        code: "custom",
        path: ["map", "attributionHtml"],
        message: "A tile provider requires visible attribution HTML.",
      });
    }

    if (config.map.tileUrl && !config.map.attributionRequired) {
      ctx.addIssue({
        code: "custom",
        path: ["map", "attributionRequired"],
        message: "Attribution must remain required when a tile URL is set.",
      });
    }

    if (config.map.providerId === "openstreetmap-standard") {
      if (!config.map.developmentOnly) {
        ctx.addIssue({
          code: "custom",
          path: ["map", "developmentOnly"],
          message:
            "OpenStreetMap standard tiles are development-only. They have no SLA and forbid offline downloads.",
        });
      }
      if (config.map.offlineTilesPermitted || config.offline.allowBasemapDownload) {
        ctx.addIssue({
          code: "custom",
          path: ["offline", "allowBasemapDownload"],
          message:
            "OpenStreetMap standard tiles must not be offered as an offline basemap.",
        });
      }
    }

    if (config.analytics.enabled !== config.features.analytics) {
      ctx.addIssue({
        code: "custom",
        path: ["analytics", "enabled"],
        message: "analytics.enabled must match features.analytics.",
      });
    }

    if (config.offline.enabled !== config.features.offlineDownloads) {
      ctx.addIssue({
        code: "custom",
        path: ["offline", "enabled"],
        message: "offline.enabled must match features.offlineDownloads.",
      });
    }

    if (config.offline.allowBasemapDownload && !config.map.offlineTilesPermitted) {
      ctx.addIssue({
        code: "custom",
        path: ["offline", "allowBasemapDownload"],
        message:
          "Basemap downloads are allowed only when the selected provider explicitly permits offline tiles.",
      });
    }

    if (config.privacy.requireAccount) {
      ctx.addIssue({
        code: "custom",
        path: ["privacy", "requireAccount"],
        message:
          "Basic visitor experiences must not require an account. Keep privacy.requireAccount false.",
      });
    }

    if (config.privacy.collectPersonalInformation) {
      ctx.addIssue({
        code: "custom",
        path: ["privacy", "collectPersonalInformation"],
        message:
          "Phase 1 configuration must not collect personal information.",
      });
    }

    if (config.privacy.storePreciseVisitorLocation) {
      ctx.addIssue({
        code: "custom",
        path: ["privacy", "storePreciseVisitorLocation"],
        message: "Do not store precise visitor location.",
      });
    }
  });

export type ProjectConfig = z.infer<typeof projectConfigSchema>;
export type FeatureFlags = z.infer<typeof featureFlagsSchema>;
export type ContentStatus = z.infer<typeof contentStatusSchema>;
