import { existsSync, mkdirSync, copyFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createInterface } from "node:readline";
import { detect } from "./detect.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const TEMPLATES = join(__dirname, "..", "templates");

function copyTemplate(src, dest) {
  const destDir = dirname(dest);
  if (!existsSync(destDir)) {
    mkdirSync(destDir, { recursive: true });
  }
  copyFileSync(src, dest);
}

function ask(question) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim().toLowerCase());
    });
  });
}

export async function install(flags = []) {
  const projectRoot = process.cwd();
  const autoYes = flags.includes("--yes");

  console.log("\n  @tcanaud/qa-system v1.0.0\n");

  // ── Detect environment ──────────────────────────────
  const env = detect(projectRoot);

  console.log("  Environment detected:");
  console.log(`    .qa/:             ${env.hasQa ? "yes" : "no"}`);
  console.log(`    .features/:       ${env.hasFeatures ? "yes" : "no"}`);
  console.log(`    .agreements/:     ${env.hasAgreements ? "yes" : "no"}`);
  console.log(`    .knowledge/:      ${env.hasKnowledge ? "yes" : "no"}`);
  console.log(`    .product/:        ${env.hasProduct ? "yes" : "no"}`);
  console.log(`    specs/:           ${env.hasSpecs ? "yes" : "no"}`);
  console.log(`    Claude commands:  ${env.hasClaudeCommands ? "yes" : "no"}`);
  console.log();

  const qaDir = join(projectRoot, ".qa");

  if (existsSync(qaDir) && !autoYes) {
    const answer = await ask("  .qa/ already exists. Overwrite templates? (y/N) ");
    if (answer !== "y" && answer !== "yes") {
      console.log("  Skipping. Use '@tcanaud/qa-system update' to update commands only.\n");
      return;
    }
  }

  // ── Phase 1/2: Create .qa/ directory ────────────────
  console.log("  [1/2] Creating .qa/ directory...");

  if (!existsSync(qaDir)) {
    mkdirSync(qaDir, { recursive: true });
    console.log("    create .qa/");
  } else {
    console.log("    skip .qa/ (already exists)");
  }

  // ── Phase 2/2: Install Claude Code commands ─────────
  console.log("  [2/2] Installing Claude Code commands...");

  if (!env.hasClaudeCommands) {
    mkdirSync(join(projectRoot, ".claude", "commands"), { recursive: true });
    console.log("    create .claude/commands/");
  }

  const commandMappings = [
    ["commands/qa.plan.md", ".claude/commands/qa.plan.md"],
    ["commands/qa.run.md", ".claude/commands/qa.run.md"],
    ["commands/qa.check.md", ".claude/commands/qa.check.md"],
  ];

  for (const [src, dest] of commandMappings) {
    const srcPath = join(TEMPLATES, src);
    if (existsSync(srcPath)) {
      copyTemplate(srcPath, join(projectRoot, dest));
      console.log(`    write ${dest}`);
    }
  }

  // ── Done ────────────────────────────────────────────
  console.log();
  console.log("  Done! QA System installed.");
  console.log();
  console.log("  Next steps:");
  console.log("    1. Run /qa.plan {feature} to generate test scripts");
  console.log("    2. Run /qa.run {feature} to execute and get a verdict");
  console.log("    3. Run /qa.check to see freshness across all features");
  console.log();
}
