import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { projectConfigSchema } from "../src/config/schema.ts";
import {
  categoryPinLegend,
  categoryPinStyle,
} from "../src/modules/map/category-pins.ts";

const config = projectConfigSchema.parse(
  JSON.parse(
    readFileSync(resolve(process.cwd(), "project.config.json"), "utf8"),
  ) as unknown,
);

describe("category pin branding", () => {
  it("gives each Weddin category its own colour and emoji", () => {
    const categories = [
      "accommodation",
      "attraction",
      "day-trip",
      "experience",
      "food",
      "heritage",
      "museum",
      "park",
      "practical",
      "region",
      "service",
      "shop",
      "village",
    ];
    const legend = categoryPinLegend(config, categories);
    const colours = new Set(legend.map((item) => item.colour));
    const emojis = new Set(legend.map((item) => item.emoji));

    expect(legend).toHaveLength(categories.length);
    expect(colours.size).toBe(categories.length);
    expect(emojis.size).toBe(categories.length);
    expect(categoryPinStyle(config, "food")).toEqual({
      colour: "#B45309",
      emoji: "🍽️",
    });
    expect(categoryPinStyle(config, "heritage").emoji).toBe("🏛️");
  });
});
