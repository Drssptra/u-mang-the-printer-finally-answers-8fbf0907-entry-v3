// Entry point: build the printer's comeback, validate it against the
// competition gate (1–240 characters, single line, no trailing newline),
// then write it byte-for-byte to /output/entry.txt.

import { chmod, mkdir, writeFile } from "node:fs/promises";
import { OUTPUT_DIR, OUTPUT_FILE, buildLine, checkLine } from "./entry.ts";

const line = buildLine();
const problems = checkLine(line);

if (problems.length > 0) {
  console.error(`entry failed validation: ${problems.join("; ")}`);
  process.exit(1);
}

await mkdir(OUTPUT_DIR, { recursive: true });
// Buffer.from pins the bytes to the string's UTF-8 form; no newline added.
// Mode 0644 keeps the output world-readable whatever the umask is.
await writeFile(OUTPUT_FILE, Buffer.from(line, "utf8"), { mode: 0o644 });
// chmod is not masked by the umask, so the output is world-readable.
await chmod(OUTPUT_FILE, 0o644);

console.log(line);
