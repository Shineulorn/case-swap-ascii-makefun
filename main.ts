import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
// The regex matches only ASCII letters; all else passes through.
const swapped = text.replace(/[a-zA-Z]/g, (ch) =>
  ch <= "Z" ? ch.toLowerCase() : ch.toUpperCase(), // ASCII-only match above
);
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), swapped);
