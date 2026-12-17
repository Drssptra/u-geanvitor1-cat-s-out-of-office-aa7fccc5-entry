// Cat's Out-of-Office — one-line auto-reply written by the cat left in charge.
//
// Why this line works:
// - It opens as a real out-of-office notice, so the subject lands instantly.
// - The joke is physical and feline: the cat cannot type because the human
//   took the "opposable thumbs" on vacation — a fresh excuse, not a stock pun.
// - The twist reorders priorities the way a cat would: everything waits for
//   the human's return, except food, which gets immediate, ceremonial
//   treatment ("leave it by my bowl and back away slowly").
// - Deadpan self-importance throughout: the cat is not apologetic, it is
//   issuing instructions to the email sender.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Out of office: my human went on vacation and took the opposable thumbs, so I'll reply when he's back — unless it's about food, then leave it by my bowl and back away slowly.";

// Gate: 1-200 characters, exactly one line, not only whitespace.
if (line.length < 1 || line.length > 200) {
  throw new Error(`line length ${line.length} outside 1-200`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
// No trailing newline in the file; stdout gets the line plus a newline.
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
