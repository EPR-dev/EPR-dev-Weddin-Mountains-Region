import * as z from "zod";
import {
  contentStatusSchema,
  coordinatesSchema,
  geometryStatusSchema,
  httpsOrRootPathSchema,
  isoDateSchema,
  stableIdSchema,
} from "./schema.ts";

const unknownSafeAccessSchema = z.enum(["yes", "no", "unknown"]);

export const accessibilitySchema = z.strictObject({
  wheelchairAccess: unknownSafeAccessSchema.optional(),
  accessibleParking: unknownSafeAccessSchema.optional(),
  accessibleToilets: unknownSafeAccessSchema.optional(),
  pathSurface: z.string().min(1).optional(),
  seating: z.string().min(1).optional(),
  gradients: z.string().min(1).optional(),
  sensoryConsiderations: z.string().min(1).optional(),
});

export const locationSchema = z
  .strictObject({
    id: stableIdSchema,
    name: z.string().min(1),
    category: z.string().min(1),
    subcategories: z.array(z.string().min(1)).optional(),
    description: z.string().min(1),
    geometryStatus: geometryStatusSchema,
    coordinates: coordinatesSchema.optional(),
    images: z
      .array(
        z.strictObject({
          src: httpsOrRootPathSchema,
          alt: z.string().min(1),
          credit: z.string().min(1),
        }),
      )
      .optional(),
    openingHours: z.string().min(1).optional(),
    contact: z
      .strictObject({
        phone: z.string().min(1).optional(),
        email: z.email().optional(),
        website: httpsOrRootPathSchema.optional(),
      })
      .optional(),
    website: httpsOrRootPathSchema.optional(),
    bookingUrl: httpsOrRootPathSchema.optional(),
    address: z.string().min(1).optional(),
    accessibility: accessibilitySchema.optional(),
    amenities: z.array(z.string().min(1)).optional(),
    navigationUrl: httpsOrRootPathSchema.optional(),
    coordinateSource: z.string().min(1).optional(),
    interpretiveContent: z.string().min(1).optional(),
    media: z
      .array(
        z.strictObject({
          kind: z.enum(["audio", "video"]),
          src: httpsOrRootPathSchema,
          credit: z.string().min(1),
        }),
      )
      .optional(),
    tags: z.array(z.string().min(1)).optional(),
    relatedLocationIds: z.array(stableIdSchema).optional(),
    passportEligible: z.boolean().optional(),
    trailIds: z.array(stableIdSchema).optional(),
    lastUpdated: isoDateSchema,
    contentStatus: contentStatusSchema,
  })
  .superRefine((location, ctx) => {
    if (location.geometryStatus === "unlocated" && location.coordinates) {
      ctx.addIssue({
        code: "custom",
        path: ["coordinates"],
        message: "Unlocated records must omit coordinates. Do not invent a position.",
      });
    }
    if (location.geometryStatus === "verified" && !location.coordinates) {
      ctx.addIssue({
        code: "custom",
        path: ["coordinates"],
        message: "Verified locations must include coordinates from a supplied dataset.",
      });
    }
    if (location.geometryStatus === "unlocated" && location.navigationUrl) {
      ctx.addIssue({
        code: "custom",
        path: ["navigationUrl"],
        message: "Navigation links need verified coordinates.",
      });
    }
  });

export const locationCollectionSchema = z
  .strictObject({
    contentStatus: contentStatusSchema,
    locations: z.array(locationSchema),
  })
  .superRefine((collection, ctx) => {
    const seen = new Set<string>();
    collection.locations.forEach((location, index) => {
      if (seen.has(location.id)) {
        ctx.addIssue({
          code: "custom",
          path: ["locations", index, "id"],
          message: `Duplicate location id "${location.id}".`,
        });
      }
      seen.add(location.id);
    });
  });

export type LocationRecord = z.infer<typeof locationSchema>;
export type LocationCollection = z.infer<typeof locationCollectionSchema>;
