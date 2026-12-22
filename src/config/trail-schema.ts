import * as z from "zod";
import {
  contentStatusSchema,
  geometryStatusSchema,
  stableIdSchema,
} from "./schema.ts";
import { accessibilitySchema } from "./location-schema.ts";

const positionSchema = z.tuple([
  z.number().gte(-180).lte(180),
  z.number().gte(-90).lte(90),
]);

const lineStringSchema = z.strictObject({
  type: z.literal("LineString"),
  coordinates: z.array(positionSchema).min(2),
});

const multiLineStringSchema = z.strictObject({
  type: z.literal("MultiLineString"),
  coordinates: z.array(z.array(positionSchema).min(2)).min(1),
});

const measureSchema = z.strictObject({
  value: z.number().positive(),
  unit: z.string().min(1),
  source: z.enum(["supplied", "estimated"]),
});

export const trailSchema = z
  .strictObject({
    id: stableIdSchema,
    name: z.string().min(1),
    description: z.string().min(1),
    travelMode: z.enum(["walking", "driving", "cycling", "mixed"]),
    geometryStatus: geometryStatusSchema,
    geometry: z.union([lineStringSchema, multiLineStringSchema]).optional(),
    stopOrder: z.enum(["ordered", "unordered"]),
    stops: z
      .array(
        z.strictObject({
          locationId: stableIdSchema,
          sequence: z.number().int().positive().optional(),
        }),
      )
      .min(1),
    distance: measureSchema.optional(),
    duration: measureSchema.optional(),
    difficulty: z.string().min(1).optional(),
    accessibility: accessibilitySchema.optional(),
    parking: z.string().min(1).optional(),
    amenities: z.string().min(1).optional(),
    startLocationId: stableIdSchema.optional(),
    endLocationId: stableIdSchema.optional(),
    safety: z.string().min(1).optional(),
    seasonalConsiderations: z.string().min(1).optional(),
    passportCollectionId: stableIdSchema.optional(),
    contentStatus: contentStatusSchema,
  })
  .superRefine((trail, ctx) => {
    if (trail.geometryStatus === "unlocated" && trail.geometry) {
      ctx.addIssue({
        code: "custom",
        path: ["geometry"],
        message:
          "Unlocated trails must omit geometry. Do not invent a route or a straight line between stops.",
      });
    }
    if (trail.geometryStatus === "verified" && !trail.geometry) {
      ctx.addIssue({
        code: "custom",
        path: ["geometry"],
        message: "Verified trails must include curated geometry from a supplied dataset.",
      });
    }
    if (trail.stopOrder === "ordered") {
      trail.stops.forEach((stop, index) => {
        if (stop.sequence !== index + 1) {
          ctx.addIssue({
            code: "custom",
            path: ["stops", index, "sequence"],
            message: "Ordered trails need consecutive stop sequence numbers starting at 1.",
          });
        }
      });
    }
  });

export const trailCollectionSchema = z
  .strictObject({
    contentStatus: contentStatusSchema,
    trails: z.array(trailSchema),
  })
  .superRefine((collection, ctx) => {
    const seen = new Set<string>();
    collection.trails.forEach((trail, index) => {
      if (seen.has(trail.id)) {
        ctx.addIssue({
          code: "custom",
          path: ["trails", index, "id"],
          message: `Duplicate trail id "${trail.id}".`,
        });
      }
      seen.add(trail.id);
    });
  });

export type TrailRecord = z.infer<typeof trailSchema>;
export type TrailCollection = z.infer<typeof trailCollectionSchema>;
