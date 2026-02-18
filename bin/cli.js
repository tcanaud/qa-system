#!/usr/bin/env node

import { argv, exit } from "node:process";

const command = argv[2];
const flags = argv.slice(3);

const HELP = `
qa-system — Governance-native QA verification for the kai governance stack.

Usage:
  npx @tcanaud/qa-system init      Scaffold .qa/ directory and install slash commands
  npx @tcanaud/qa-system update    Update commands without touching .qa/ user data
  npx @tcanaud/qa-system help      Show this help message

Options (init):
  --yes             Skip confirmation prompts

Claude Code commands (after init):
  /qa.plan {feature}    Generate test scripts from spec.md + agreement.yaml
  /qa.run {feature}     Execute test scripts and produce PASS/FAIL verdict
  /qa.check             Check test plan freshness across all features
`;

switch (command) {
  case "init": {
    const { install } = await import("../src/installer.js");
    install(flags);
    break;
  }
  case "update": {
    const { update } = await import("../src/updater.js");
    update(flags);
    break;
  }
  case "help":
  case "--help":
  case "-h":
  case undefined:
    console.log(HELP);
    break;
  default:
    console.error(`Unknown command: ${command}`);
    console.log(HELP);
    exit(1);
}
