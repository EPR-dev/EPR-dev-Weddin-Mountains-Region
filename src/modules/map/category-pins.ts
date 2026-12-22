import type { ProjectConfig } from "../../config/schema.ts";

export type CategoryPinStyle = {
  colour: string;
  emoji: string;
};

export const DEFAULT_CATEGORY_PIN: CategoryPinStyle = {
  colour: "#1F5C45",
  emoji: "📍",
};

export function categoryPinStyle(
  config: ProjectConfig,
  category: string,
): CategoryPinStyle {
  return config.map.categoryPins?.[category] ?? DEFAULT_CATEGORY_PIN;
}

export function categoryPinLegend(
  config: ProjectConfig,
  categories: string[],
): Array<{ category: string } & CategoryPinStyle> {
  return categories.map((category) => ({
    category,
    ...categoryPinStyle(config, category),
  }));
}

export function categoryPinIconUrl(style: CategoryPinStyle): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="44" viewBox="0 0 36 44">
    <path d="M18 42 C18 42 4 26 4 16 A14 14 0 1 1 32 16 C32 26 18 42 18 42 Z" fill="${style.colour}" stroke="#ffffff" stroke-width="2"/>
    <text x="18" y="20" text-anchor="middle" font-size="14">${style.emoji}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
