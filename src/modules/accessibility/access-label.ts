export function accessLabel(
  value: "yes" | "no" | "unknown" | undefined,
): string {
  if (value === "yes") {
    return "Yes";
  }
  if (value === "no") {
    return "No";
  }
  return "Unknown";
}
