import { render } from "@testing-library/react";
import { resolve } from "node:path";
import { VisitorApp } from "../../src/components/VisitorApp.tsx";
import { loadAndValidateProject } from "../../src/config/load-project.ts";

export function loadExample(relativePath: string) {
  return loadAndValidateProject(resolve(process.cwd(), relativePath));
}

export function renderVisitor(
  relativePath = "examples/regional-tourism-destination/project.config.json",
) {
  const project = loadExample(relativePath);
  return {
    project,
    ...render(
      <VisitorApp
        config={project.config}
        locations={project.locations}
        trails={project.trails}
        events={project.events}
        passport={project.passport}
      />,
    ),
  };
}
