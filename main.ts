import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

// Read entry.txt next to this file and emit its exact bytes to stdout.
let data: Buffer;
try {
  data = readFileSync(entryPath);
} catch (err) {
  const reason = err instanceof Error ? err.message : String(err);
  console.error(`error: could not read entry.txt at ${entryPath}: ${reason}`);
  process.exit(1);
}

if (!data || data.length === 0) {
  console.error("error: entry.txt is empty; nothing to output");
  process.exit(1);
}

process.stdout.write(data);
