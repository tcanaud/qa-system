import { existsSync, copyFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const TEMPLATES = join(__dirname, "..", "templates");

function copyTemplate(src, dest) {
  const destDir = dirname(dest);
  if (!existsSync(destDir)) {
    mkdirSync(destDir, { recursive: true });
  }
  copyFileSync(src, dest);
}

export function update(flags = []) {
  const projectRoot = process.cwd();

  console.log("\n  qa-system update\n");

  if (!existsSync(join(projectRoot, ".qa"))) {
    console.error("  Error: .qa/ not found. Run 'npx @tcanaud/qa-system init' first.");
    process.exit(1);
  }

  // Update Claude Code commands
  console.log("  Updating Claude Code commands...");

  const commandMappings = [
    ["commands/qa.plan.md", ".claude/commands/qa.plan.md"],
    ["commands/qa.run.md", ".claude/commands/qa.run.md"],
    ["commands/qa.check.md", ".claude/commands/qa.check.md"],
  ];

  for (const [src, dest] of commandMappings) {
    const srcPath = join(TEMPLATES, src);
    if (existsSync(srcPath)) {
      copyTemplate(srcPath, join(projectRoot, dest));
      console.log(`    update ${dest}`);
    }
  }

  console.log();
  console.log("  Done! Commands updated.");
  console.log("  Your .qa/ test plans and scripts are untouched.\n");
}
