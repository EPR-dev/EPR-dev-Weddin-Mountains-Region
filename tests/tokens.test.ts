import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { loadAndValidateProject } from "../src/config/load-project.ts";
import { tokensFromConfig } from "../src/core/tokens.ts";

describe("design tokens", () => {
  it("maps configuration branding onto CSS variables", () => {
    const { config } = loadAndValidateProject(
      resolve(
        process.cwd(),
        "examples/conservation-interpretation/project.config.json",
      ),
    );
    const tokens = tokensFromConfig(config);
    expect(tokens["--ll-colour-primary"]).toBe(config.branding.colours.primary);
    expect(tokens["--ll-colour-secondary"]).toBe(config.branding.colours.secondary);
    expect(tokens["--ll-font-heading"]).toBe(config.branding.typography.headingFamily);
  });
});
