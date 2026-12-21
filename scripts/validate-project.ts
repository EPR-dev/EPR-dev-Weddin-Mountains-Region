import {
  loadAndValidateProject,
  resolveProjectConfigPath,
  validateAllExampleProjects,
} from "../src/config/load-project.ts";
import { ProjectValidationError } from "../src/core/validation-error.ts";

function main(): void {
  const cwd = process.cwd();
  try {
    const activePath = resolveProjectConfigPath(cwd, process.env.LL_PROJECT_CONFIG);
    loadAndValidateProject(activePath);
    validateAllExampleProjects(cwd);
    console.log(`Validated project configuration: ${activePath}`);
    console.log("Validated all example configurations.");
  } catch (error) {
    if (error instanceof ProjectValidationError) {
      console.error(error.message);
    } else if (error instanceof Error) {
      console.error(error.message);
    } else {
      console.error("Validation failed.");
    }
    process.exitCode = 1;
  }
}

main();
