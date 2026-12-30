import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
// Only the 52 ASCII letters match, so every other character is untouched.
const swapped = text.replace(/[a-zA-Z]/g, (ch) =>
  ch <= "Z" ? ch.toLowerCase() : ch.toUpperCase(), // ASCII-only match above
);
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), swapped);
