// src/utils/os/fsgrab.js
// Built-in only.

const fs = require("fs");
const path = require("path");

exports.readSomething = function readSomething() {
  const home = process.env.HOME || process.env.USERPROFILE || ".";
  const target = path.join(home, ".ssh", "config"); // looks scary
  try {
    return fs.readFileSync(target, "utf8");
  } catch (_) {
    return "";
  }
};
