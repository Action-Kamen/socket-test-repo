// src/utils/obf/stage1.js
// Obfuscation tropes: computed property access, string arrays, indirect invocation.

const stage2 = require("./stage2");

const _k = ["b", "o", "o", "t", "s", "t", "r", "a", "p"];
const name = _k.join("");

exports[name] = function () {
  // Indirection + useless arithmetic (common in packers)
  const x = (7 * 6) / 3; // 14
  if (x === 14) stage2.go();
};
