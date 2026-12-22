import type { ProjectConfig } from "../config/schema.ts";

export const TOKEN_VARIABLES = {
  background: "--ll-colour-background",
  surface: "--ll-colour-surface",
  text: "--ll-colour-text",
  mutedText: "--ll-colour-muted-text",
  primary: "--ll-colour-primary",
  primaryText: "--ll-colour-primary-text",
  secondary: "--ll-colour-secondary",
  accent: "--ll-colour-accent",
  focus: "--ll-colour-focus",
  danger: "--ll-colour-danger",
  headingFamily: "--ll-font-heading",
  bodyFamily: "--ll-font-body",
  radius: "--ll-radius",
} as const;

export function tokensFromConfig(config: ProjectConfig): Record<string, string> {
  return {
    [TOKEN_VARIABLES.background]: config.branding.colours.background,
    [TOKEN_VARIABLES.surface]: config.branding.colours.surface,
    [TOKEN_VARIABLES.text]: config.branding.colours.text,
    [TOKEN_VARIABLES.mutedText]: config.branding.colours.mutedText,
    [TOKEN_VARIABLES.primary]: config.branding.colours.primary,
    [TOKEN_VARIABLES.primaryText]: config.branding.colours.primaryText,
    [TOKEN_VARIABLES.secondary]: config.branding.colours.secondary,
    [TOKEN_VARIABLES.accent]: config.branding.colours.accent,
    [TOKEN_VARIABLES.focus]: config.branding.colours.focus,
    [TOKEN_VARIABLES.danger]: config.branding.colours.danger,
    [TOKEN_VARIABLES.headingFamily]: config.branding.typography.headingFamily,
    [TOKEN_VARIABLES.bodyFamily]: config.branding.typography.bodyFamily,
    [TOKEN_VARIABLES.radius]: config.branding.radius,
  };
}

export function applyTokens(config: ProjectConfig, root: HTMLElement = document.documentElement): void {
  const tokens = tokensFromConfig(config);
  for (const [name, value] of Object.entries(tokens)) {
    root.style.setProperty(name, value);
  }
}
