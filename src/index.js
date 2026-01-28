// src/index.js
// Entry point intentionally routes through "weird" paths.

const path = require("path");

// Dynamic require pattern (often flagged as "Dynamic require" / anomaly)
const mod = "./utils/" + (process.env.FEATURE_FLAG ? "os/shell" : "net/beacon");
require(mod).run();

// Pull in staged obfuscation chain
require(path.join(__dirname, "utils/obf/stage1")).bootstrap();
