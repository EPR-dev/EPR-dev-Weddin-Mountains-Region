import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderVisitor } from "./helpers/render-visitor.tsx";

describe("visitor shell", () => {
  it("shows the fictional banner and the accessible location list", () => {
    window.history.pushState({}, "", "/");
    renderVisitor("examples/heritage-walking-trail/project.config.json");

    expect(
      screen.getByRole("heading", { name: "Lantern Street Heritage Walk" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("status")[0]).toHaveTextContent(/fictional/i);
    expect(screen.getByRole("heading", { name: "Location list" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute(
      "href",
      "#main",
    );
    expect(screen.getByRole("main")).toHaveAttribute("tabindex", "-1");
  });
});
