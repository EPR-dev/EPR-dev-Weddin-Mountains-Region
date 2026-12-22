import { describe, expect, it } from "vitest";
import { serializeJsonLd } from "../src/core/safe-json-ld.ts";

describe("JSON-LD serialisation", () => {
  it("escapes script-breaking characters from imported text", () => {
    const html = serializeJsonLd({
      name: "Lookout</script><script>alert(1)</script>",
    });
    expect(html).not.toContain("</script>");
    expect(html).toContain("\\u003c/script>");
  });
});
