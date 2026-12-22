import { useEffect } from "react";
import projectConfig from "virtual:project-config";
import projectEvents from "virtual:project-events";
import projectLocations from "virtual:project-locations";
import projectPassport from "virtual:project-passport";
import projectTrails from "virtual:project-trails";
import { VisitorApp } from "./components/VisitorApp.tsx";
import { ErrorBoundary } from "./core/ErrorBoundary.tsx";
import { applyTokens } from "./core/tokens.ts";

export function App() {
  useEffect(() => {
    applyTokens(projectConfig);
    document.title = projectConfig.search.title;
    const stylesheet = projectConfig.branding.typography.fontStylesheet;
    if (!stylesheet) {
      return;
    }
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = stylesheet;
    document.head.appendChild(link);
    return () => {
      link.remove();
    };
  }, []);

  return (
    <ErrorBoundary>
      <VisitorApp
        config={projectConfig}
        locations={projectLocations}
        trails={projectTrails}
        events={projectEvents}
        passport={projectPassport}
      />
    </ErrorBoundary>
  );
}
