import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry for make.fun bounty "The Funniest Thing Your Washing Machine Would Say"
// (u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3).
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
//
// The line, in the machine's own first-person voice:
//   - Unmistakably a washing machine: the sock vanishes inside the drum,
//     and the joke turns on the machine knowing what happened to it.
//   - The misdirect: the owner blames the dryer; the washer has been
//     enjoying the false accusation all along.
//   - Smug, deadpan attitude held from the first word to the last, and the
//     laugh lands in the second sentence with no throat-clearing.
const ENTRY = `I know where your left sock goes. I just enjoy watching you blame the dryer.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
