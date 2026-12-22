import { describe, expect, it } from "vitest";
import { passportCollectionSchema } from "../src/config/passport-schema.ts";

const validPassport = {
  contentStatus: "fictional",
  campaigns: [
    {
      id: "lantern-street-stamps",
      name: "Lantern Street stamps",
      description: "Fictional campaign.",
      storage: "local",
      allowManualStamps: false,
      stamps: [
        {
          id: "stamp-hall",
          name: "Hall stamp",
          method: "qr",
          qrSlug: "lantern-street-hall",
        },
      ],
      contentStatus: "fictional",
    },
  ],
};

describe("passport schema", () => {
  it("accepts a local fictional campaign", () => {
    expect(passportCollectionSchema.safeParse(validPassport).success).toBe(true);
  });

  it("rejects a manual stamp when manual stamps are not allowed", () => {
    const invalid = structuredClone(validPassport);
    Object.assign(invalid.campaigns[0]?.stamps[0] ?? {}, { method: "manual" });
    expect(passportCollectionSchema.safeParse(invalid).success).toBe(false);
  });

  it("rejects a location stamp without a supplied radius", () => {
    const invalid = structuredClone(validPassport);
    Object.assign(invalid.campaigns[0]?.stamps[0] ?? {}, {
      method: "location",
      locationId: "lantern-street-hall",
    });
    expect(passportCollectionSchema.safeParse(invalid).success).toBe(false);
  });
});
