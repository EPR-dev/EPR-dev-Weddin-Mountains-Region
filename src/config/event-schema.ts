import * as z from "zod";
import {
  contentStatusSchema,
  httpsOrRootPathSchema,
  stableIdSchema,
  timeZoneSchema,
} from "./schema.ts";

const offsetDateTimeSchema = z.iso.datetime({ offset: true });

export const eventSchema = z
  .strictObject({
    id: stableIdSchema,
    name: z.string().min(1),
    description: z.string().min(1),
    start: offsetDateTimeSchema,
    end: offsetDateTimeSchema,
    timeZone: timeZoneSchema.optional(),
    locationId: stableIdSchema.optional(),
    status: z.enum([
      "scheduled",
      "cancelled",
      "postponed",
      "sold-out",
      "completed",
      "archived",
    ]),
    attendance: z.enum(["free", "ticketed", "registration"]),
    ticketUrl: httpsOrRootPathSchema.optional(),
    categories: z.array(z.string().min(1)).optional(),
    contentStatus: contentStatusSchema,
  })
  .superRefine((event, ctx) => {
    if (Date.parse(event.end) < Date.parse(event.start)) {
      ctx.addIssue({
        code: "custom",
        path: ["end"],
        message: "Event end must be the same as or after the start.",
      });
    }
    if (event.attendance === "ticketed" && !event.ticketUrl) {
      ctx.addIssue({
        code: "custom",
        path: ["ticketUrl"],
        message: "Ticketed events need an external ticket URL. This framework does not sell tickets.",
      });
    }
  });

export const eventCollectionSchema = z
  .strictObject({
    contentStatus: contentStatusSchema,
    timeZone: timeZoneSchema,
    events: z.array(eventSchema),
  })
  .superRefine((collection, ctx) => {
    const seen = new Set<string>();
    collection.events.forEach((event, index) => {
      if (seen.has(event.id)) {
        ctx.addIssue({
          code: "custom",
          path: ["events", index, "id"],
          message: `Duplicate event id "${event.id}".`,
        });
      }
      seen.add(event.id);
    });
  });

export type EventRecord = z.infer<typeof eventSchema>;
export type EventCollection = z.infer<typeof eventCollectionSchema>;
