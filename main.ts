import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const ENTRY =
  "AI stocks will beat Bitcoin over the next 12 months: earnings can compound every quarter, while Bitcoin must wait for the next believer with a bigger wallet.";

const EXPECTED_LENGTH = 157;

function validate(entry: string): void {
  if (entry.length < 1 || entry.length > 180) {
    throw new Error(`Entry must be 1..180 characters, got ${entry.length}`);
  }
  if (entry !== entry.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace");
  }
  if (entry.length !== EXPECTED_LENGTH) {
    throw new Error(
      `Entry must be exactly ${EXPECTED_LENGTH} characters, got ${entry.length}`,
    );
  }
  for (const required of ["AI stocks", "Bitcoin", "12 months"]) {
    if (!entry.includes(required)) {
      throw new Error(`Entry must contain "${required}"`);
    }
  }
  if (/[\r\n]/.test(entry)) {
    throw new Error("Entry must be one line");
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

console.log(`Wrote entry.txt (${ENTRY.length} characters) to ${outputDir}`);
