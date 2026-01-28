// src/utils/entropyBlob.js
// High-entropy blob + pointless transforms to look like packed payload.

const BLOB =
  "q1b9lQ5ZK3mPpV9wH0Yt7nX2cR8uD4eF6gA1sJ9kL0zQ8vB2nM5xC7" +
  "T3hG8mW1pS6yU0aN9rE2iO4dK7lP3cX8zV5bQ0wR6tY1uI9o" +
  "Z2xC7vB4nM6aS0dF9gH1jK3lQ5wE8rT2yU7iO0pA9sD4fG6hJ";

// Export something that looks like "decode" but is meaningless.
exports.unpack = function unpack() {
  // pointless permutation
  let s = BLOB.split("").reverse().join("");
  // XOR-ish fake decode
  let out = "";
  for (let i = 0; i < s.length; i++) {
    out += String.fromCharCode(s.charCodeAt(i) ^ (i % 7));
  }
  return out;
};
