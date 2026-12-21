import * as z from "zod";
import {
  contentStatusSchema,
  httpsOrRootPathSchema,
  isoDateSchema,
  stableIdSchema,
} from "./schema.ts";

export const passportStampSchema = z
  .strictObject({
    id: stableIdSchema,
    name: z.string().min(1),
    method: z.enum(["location", "qr", "manual"]),
    locationId: stableIdSchema.optional(),
    collectionRadiusMetres: z.number().positive().optional(),
    qrSlug: stableIdSchema.optional(),
    artwork: httpsOrRootPathSchema.optional(),
  })
  .superRefine((stamp, ctx) => {
    if (stamp.method === "location") {
      if (!stamp.locationId) {
        ctx.addIssue({
          code: "custom",
          path: ["locationId"],
          message: "Location stamps need a locationId.",
        });
      }
      if (stamp.collectionRadiusMetres === undefined) {
        ctx.addIssue({
          code: "custom",
          path: ["collectionRadiusMetres"],
          message: "Location stamps need a supplied collection radius in metres.",
        });
      }
    }
    if (stamp.method === "qr" && !stamp.qrSlug) {
      ctx.addIssue({
        code: "custom",
        path: ["qrSlug"],
        message: "QR stamps need a human-readable slug with no secrets.",
      });
    }
  });

export const passportCampaignSchema = z
  .strictObject({
    id: stableIdSchema,
    name: z.string().min(1),
    description: z.string().min(1),
    startsOn: isoDateSchema.optional(),
    endsOn: isoDateSchema.optional(),
    storage: z.literal("local"),
    allowManualStamps: z.boolean(),
    stamps: z.array(passportStampSchema).min(1),
    milestones: z
      .array(
        z.strictObject({
          id: stableIdSchema,
          requiredCount: z.number().int().positive(),
          label: z.string().min(1),
        }),
      )
      .optional(),
    contentStatus: contentStatusSchema,
  })
  .superRefine((campaign, ctx) => {
    if (campaign.startsOn && campaign.endsOn && campaign.endsOn < campaign.startsOn) {
      ctx.addIssue({
        code: "custom",
        path: ["endsOn"],
        message: "Campaign end date must be the same as or after the start date.",
      });
    }
    campaign.stamps.forEach((stamp, index) => {
      if (stamp.method === "manual" && !campaign.allowManualStamps) {
        ctx.addIssue({
          code: "custom",
          path: ["stamps", index, "method"],
          message: "Manual stamps are allowed only when allowManualStamps is true.",
        });
      }
    });
  });

export const passportCollectionSchema = z
  .strictObject({
    contentStatus: contentStatusSchema,
    campaigns: z.array(passportCampaignSchema),
  })
  .superRefine((collection, ctx) => {
    const seen = new Set<string>();
    collection.campaigns.forEach((campaign, index) => {
      if (seen.has(campaign.id)) {
        ctx.addIssue({
          code: "custom",
          path: ["campaigns", index, "id"],
          message: `Duplicate passport campaign id "${campaign.id}".`,
        });
      }
      seen.add(campaign.id);
    });
  });

export type PassportCollection = z.infer<typeof passportCollectionSchema>;
