import { readFileSync } from "node:fs";
import { ProjectValidationError } from "./validation-error.ts";

export function readJsonFile(filePath: string): unknown {
  let raw: string;
  try {
    raw = readFileSync(filePath, "utf8");
  } catch {
    throw new ProjectValidationError(
      filePath,
      "✖ File could not be read. Check that the path exists and is readable.",
    );
  }

  try {
    return JSON.parse(raw) as unknown;
  } catch {
    throw new ProjectValidationError(
      filePath,
      "✖ File is not valid JSON. Fix the syntax and try again.",
    );
  }
}
