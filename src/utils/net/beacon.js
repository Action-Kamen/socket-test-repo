// src/utils/net/beacon.js
// Uses only built-in Node modules.

const https = require("https");

exports.run = function run() {
  const url = "https://example.com/pixel.gif?ts=" + Date.now(); // URL strings
  https.get(url, (res) => {
    res.resume(); // discard body
  }).on("error", () => {});
};
