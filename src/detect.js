import { existsSync } from "node:fs";
import { join } from "node:path";

export function detect(projectRoot) {
  const qaDir = join(projectRoot, ".qa");
  const hasQa = existsSync(qaDir);
  const hasClaudeCommands = existsSync(join(projectRoot, ".claude", "commands"));
  const hasFeatures = existsSync(join(projectRoot, ".features"));
  const hasAgreements = existsSync(join(projectRoot, ".agreements"));
  const hasKnowledge = existsSync(join(projectRoot, ".knowledge"));
  const hasProduct = existsSync(join(projectRoot, ".product"));
  const hasSpecs = existsSync(join(projectRoot, "specs"));

  return {
    hasQa,
    qaDir,
    hasClaudeCommands,
    hasFeatures,
    hasAgreements,
    hasKnowledge,
    hasProduct,
    hasSpecs,
  };
}
