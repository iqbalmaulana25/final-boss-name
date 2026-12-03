// Name the Final Boss — program/v1 one-liner
// Writes one original final-boss name to /output/entry.txt
// Gate: 1-60 chars, not only white space. Judge: 1-3 words, epic, memorable, fitting, fresh.
import { mkdirSync, writeFileSync } from "node:fs";

const namePart = "Mother";
const domainPart = "of Endings";

const line = [namePart, domainPart].join(" ");

function validateEntry(text: string): void {
  const len = [...text].length;
  if (len < 1 || len > 60) {
    throw new Error(`boss name out of gate: ${len} chars (need 1-60)`);
  }
  if (text.trim().length === 0) throw new Error("boss name is only white space");
  const words = text.trim().split(/\s+/).length;
  if (words < 1 || words > 3) {
    throw new Error(`boss name must be 1-3 words, got ${words}`);
  }
}

validateEntry(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
