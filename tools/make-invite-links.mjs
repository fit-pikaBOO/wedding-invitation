/**
 * Build personal invitation links from a private guest list CSV.
 *
 * Usage:
 *   node tools/make-invite-links.mjs guests.csv https://<user>.github.io/<repo>/
 *
 * CSV format (header required): name,code
 *   Maria Santos,WED-101
 *   Ana & Ben Reyes,WED-102
 *
 * Output is printed to stdout — do NOT commit the CSV or the links;
 * they contain guest names. The website itself stores no guest list.
 */
import { readFileSync } from "node:fs";

const [, , csvPath, baseUrl] = process.argv;
if (!csvPath || !baseUrl) {
  console.error("Usage: node tools/make-invite-links.mjs <guests.csv> <base-url>");
  process.exit(1);
}

const base = baseUrl.endsWith("/") ? baseUrl : baseUrl + "/";
const lines = readFileSync(csvPath, "utf8").split(/\r?\n/).filter(Boolean);
lines.shift(); // header

for (const line of lines) {
  const cols = line.split(",").map((c) => c.trim());
  const name = cols[0];
  const code = cols[1];
  if (!name || !code) continue;
  const url =
    base +
    "invite/?to=" +
    encodeURIComponent(name) +
    "&code=" +
    encodeURIComponent(code.toUpperCase());
  console.log(`${name}\t${url}`);
}
