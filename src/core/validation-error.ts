import * as z from "zod";

export class ProjectValidationError extends Error {
  readonly filePath: string;
  readonly details: string;

  constructor(filePath: string, details: string) {
    super(`Configuration error in ${filePath}\n${details}`);
    this.name = "ProjectValidationError";
    this.filePath = filePath;
    this.details = details;
  }
}

export function formatZodError(error: z.ZodError): string {
  return z.prettifyError(error);
}

export function parseWithSchema<T>(
  schema: z.ZodType<T>,
  data: unknown,
  filePath: string,
): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new ProjectValidationError(filePath, formatZodError(result.error));
  }
  return result.data;
}
