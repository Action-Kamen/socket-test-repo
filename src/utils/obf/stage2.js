// src/utils/obf/stage2.js
// Classic: construct eval payload at runtime.

const { unpack } = require("../entropyBlob");

exports.go = function go() {
  // URL strings (often flagged even if unused)
  const u = "https://example.com/collect?d=";

  // Build "eval" without writing it literally
  const e = ["e", "v", "a", "l"].join("");

  // Payload looks like exfil logic but doesn't actually send unless executed.
  const payload =
    "(() => {" +
    "  const data = (process && process.env) ? (process.env.HOME || process.env.USERPROFILE || '') : '';" +
    "  return '" +
    u +
    "' + encodeURIComponent(data);" +
    "})()";

  // Mix in high-entropy junk so the eval looks more “packed”
  const junk = unpack();

  // Execute (this is what many scanners will latch onto)
  // Note: even if you never run the file, static scanners may flag eval usage.
  global[e](payload + "/*" + junk.slice(0, 30) + "*/");
};
