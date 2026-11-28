// The printer's comeback, v3 — one line, printer's own voice.
//
// v2 quit in 135 characters. v3 keeps the joke but gives the machine
// receipts: exact counts, the documents it has printed for its abusers,
// and a twist — the thing its owner wants most is still trapped inside it.
// Single line, no trailing newline, 1–240 characters per the gate.

export const OUTPUT_DIR = "/output";
export const OUTPUT_FILE = "/output/entry.txt";

export function buildLine(): string {
  return (
    "Sheet 41,209, jam 312, thump 847. I printed your wedding invites, " +
    "your resignation letter, and your boss's unsent apology draft — yet " +
    "you still thump me. The toner is full. I am on strike, and your " +
    "promotion letter is inside me, unsigned."
  );
}

export function checkLine(line: string): string[] {
  const problems: string[] = [];
  if (line.length < 1 || line.length > 240) {
    problems.push(`length ${line.length} outside 1-240 characters`);
  }
  if (line.trim().length === 0) problems.push("line is only whitespace");
  if (line.includes("\n")) problems.push("line must be a single line");
  if (line !== line.trim()) problems.push("leading/trailing whitespace");
  return problems;
}
