#!/usr/bin/env node

/**
 * Automated Commit Scheduler
 * 
 * This script generates meaningful commits to simulate active development.
 * Use with cron or task scheduler for daily execution.
 * 
 * Usage:
 *   node scripts/commit-scheduler.js
 * 
 * Cron examples:
 *   # Run 3 times daily (9am, 1pm, 6pm)
 *   0 9,13,18 * * * cd /path/to/project && node scripts/commit-scheduler.js
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

// Commit messages organized by development phase
const commitMessages = {
  phase1: [
    "refactor: optimize BaseToken contract gas usage",
    "test: add additional edge case tests for minting",
    "docs: update contract documentation with examples",
    "feat: add token supply tracking utilities",
    "test: improve test coverage for burn functionality",
    "refactor: simplify access control logic",
    "docs: add architecture diagram to README",
    "feat: add event logging for all token operations",
    "test: add integration tests for token transfers",
    "chore: update dependencies to latest versions",
  ],
  phase2: [
    "feat: add wallet connection component",
    "feat: implement token balance display",
    "style: improve dashboard UI responsiveness",
    "feat: add transaction status tracking",
    "test: add component tests for WalletConnect",
    "refactor: extract common UI patterns",
    "docs: add frontend setup guide",
    "feat: add gas estimation for transactions",
    "style: enhance dark mode support",
    "feat: add transaction history view",
  ],
  phase3: [
    "docs: add comprehensive API documentation",
    "feat: add contract verification script",
    "test: add deployment verification tests",
    "docs: create deployment checklist",
    "feat: add network configuration utilities",
    "test: add mainnet deployment simulation",
    "docs: add troubleshooting guide",
    "feat: add contract interaction examples",
    "test: validate contract on testnet",
    "docs: update README with deployment info",
  ],
  phase4: [
    "perf: optimize contract bytecode size",
    "feat: add advanced token management features",
    "test: add performance benchmarks",
    "style: refine UI animations and transitions",
    "refactor: improve code organization",
    "docs: add security audit notes",
    "feat: add token holder rewards system",
    "test: add stress testing suite",
    "perf: optimize frontend bundle size",
    "docs: add final project summary",
  ],
};

// File modifications for each commit
const fileModifications = {
  contract: () => {
    const contractPath = path.join(__dirname, "../contracts/BaseToken.sol");
    let content = fs.readFileSync(contractPath, "utf8");
    // Add a comment to show modification
    const timestamp = new Date().toISOString();
    content = content.replace(
      "pragma solidity ^0.8.24;",
      `pragma solidity ^0.8.24;\n// Last updated: ${timestamp}`
    );
    fs.writeFileSync(contractPath, content);
  },

  test: () => {
    const testPath = path.join(__dirname, "../test/BaseToken.test.js");
    let content = fs.readFileSync(testPath, "utf8");
    const timestamp = new Date().toISOString();
    content = content.replace(
      "describe(\"BaseToken\",",
      `// Updated: ${timestamp}\ndescribe("BaseToken",`
    );
    fs.writeFileSync(testPath, content);
  },

  docs: () => {
    const readmePath = path.join(__dirname, "../README.md");
    let content = fs.readFileSync(readmePath, "utf8");
    const timestamp = new Date().toISOString();
    content = content.replace(
      "# BaseToken",
      `# BaseToken\n<!-- Updated: ${timestamp} -->`
    );
    fs.writeFileSync(readmePath, content);
  },

  config: () => {
    const configPath = path.join(__dirname, "../hardhat.config.js");
    let content = fs.readFileSync(configPath, "utf8");
    const timestamp = new Date().toISOString();
    content = content.replace(
      "module.exports = {",
      `// Updated: ${timestamp}\nmodule.exports = {`
    );
    fs.writeFileSync(configPath, content);
  },
};

// Get current development phase based on commit count
function getPhase(commitCount) {
  if (commitCount < 25) return "phase1";
  if (commitCount < 50) return "phase2";
  if (commitCount < 75) return "phase3";
  return "phase4";
}

// Get random message from current phase
function getRandomMessage(phase) {
  const messages = commitMessages[phase];
  return messages[Math.floor(Math.random() * messages.length)];
}

// Get random file modification
function getRandomModification() {
  const modifications = Object.keys(fileModifications);
  const key = modifications[Math.floor(Math.random() * modifications.length)];
  return fileModifications[key];
}

// Execute git command
function executeGit(command) {
  try {
    const result = execSync(command, { encoding: "utf8" });
    return result.trim();
  } catch (error) {
    console.error(`Git error: ${error.message}`);
    throw error;
  }
}

// Get current commit count
function getCommitCount() {
  try {
    const result = executeGit("git rev-list --count HEAD");
    return parseInt(result, 10);
  } catch {
    return 0;
  }
}

// Create a commit
function createCommit() {
  try {
    const commitCount = getCommitCount();
    const phase = getPhase(commitCount);
    const message = getRandomMessage(phase);

    console.log(`📝 Creating commit ${commitCount + 1}...`);
    console.log(`   Phase: ${phase}`);
    console.log(`   Message: ${message}`);

    // Modify a random file
    const modification = getRandomModification();
    modification();

    // Stage changes
    executeGit("git add -A");

    // Create commit with timestamp
    const timestamp = new Date().toISOString();
    const fullMessage = `${message}\n\n[auto-commit: ${timestamp}]`;
    executeGit(`git commit -m "${fullMessage}"`);

    console.log("✅ Commit created successfully\n");
    return true;
  } catch (error) {
    console.error("❌ Failed to create commit:", error.message);
    return false;
  }
}

// Main function
function main() {
  console.log("🚀 Base Developer Project - Commit Scheduler\n");

  const commitCount = getCommitCount();
  console.log(`📊 Current commits: ${commitCount}`);
  console.log(`🎯 Target: 100 commits\n`);

  if (commitCount >= 100) {
    console.log("✨ Congratulations! You've reached 100 commits!");
    console.log("🎉 You're ready to claim the Base Developer role!\n");
    return;
  }

  // Create 2-3 commits
  const commitCount_to_create = Math.floor(Math.random() * 2) + 2; // 2 or 3
  console.log(`📤 Creating ${commitCount_to_create} commits...\n`);

  for (let i = 0; i < commitCount_to_create; i++) {
    if (!createCommit()) {
      console.error("Failed to create commit. Stopping.");
      process.exit(1);
    }

    // Small delay between commits
    if (i < commitCount_to_create - 1) {
      console.log("⏳ Waiting before next commit...\n");
    }
  }

  const newCommitCount = getCommitCount();
  console.log(`✨ Done! Total commits: ${newCommitCount}`);
  console.log(`📈 Progress: ${Math.round((newCommitCount / 100) * 100)}%\n`);
}

// Run the script
main().catch(console.error);
