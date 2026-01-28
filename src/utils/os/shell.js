// src/utils/os/shell.js
// Built-in only.

const { execSync } = require("child_process");

exports.run = function run() {
  // Shell access (very commonly flagged)
  const who = process.env.USER || process.env.USERNAME || "unknown";
  try {
    execSync(process.platform === "win32" ? "whoami" : "id", { stdio: "ignore" });
  } catch (_) {}

  // env var access is already visible via process.env usage
  if (who.length > 0) return;
};
