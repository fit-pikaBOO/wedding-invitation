/**
 * Build personal invitation links from a private guest list CSV.
 *
 * Usage:
 *   node tools/make-invite-links.mjs guests.csv https://<user>.github.io/<repo>/
 *
 * CSV format (header required): name,code
 *   Maria Santos,WED-101
 *   Ana & Ben Reyes          <- blank code: a strong random code is generated
 *
 * Output columns (tab-separated): name, code, personal code-only link.
 * The site resolves guest name and MaxGuests from the private Google Sheet by code.
 * Paste the name + generated codes into the private Guests sheet.
 * Do NOT commit the CSV or the output — they contain guest names.
 */
import { readFileSync } from "node:fs";
import { randomBytes } from "node:crypto";

const [, , csvPath, baseUrl] = process.argv;
if (!csvPath || !baseUrl) {
  console.error("Usage: node tools/make-invite-links.mjs <guests.csv> <base-url>");
  process.exit(1);
}

const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

function generateCode() {
  const bytes = randomBytes(8);
  let out = "";
  for (const b of bytes) out += ALPHABET[b % ALPHABET.length];
  return out;
}

function splitCsvLine(line) {
  const out = [];
  let cur = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (quoted && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        quoted = !quoted;
      }
    } else if (ch === "," && !quoted) {
      out.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

const base = baseUrl.endsWith("/") ? baseUrl : baseUrl + "/";
const lines = readFileSync(csvPath, "utf8").split(/\r?\n/).filter((l) => l.trim());
const header = splitCsvLine(lines[0]).map((h) => h.trim().toLowerCase());
const hasHeader = header.includes("name");
const rows = hasHeader ? lines.slice(1) : lines;

console.log("name\tcode\tlink");
for (const line of rows) {
  const cols = splitCsvLine(line).map((c) => c.trim());
  const name = cols[0];
  let code = (cols[1] || "").toUpperCase();
  if (!name) continue;
  if (!code) code = generateCode();
  const url = base + "invite/?code=" + encodeURIComponent(code);
  console.log(`${name}\t${code}\t${url}`);
}
