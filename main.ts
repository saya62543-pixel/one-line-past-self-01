import * as fs from "node:fs";
import * as path from "node:path";

// One line addressed to my past self, moments before that trade.
// Written verbatim to /output/entry.txt. Deterministic: same bytes every run.
// No network, no randomness, standard library only.
const LINE =
  "That 'can't-miss 10x' at $2.40 is $0.03 by Friday — don't put your rent money in it, you'll be explaining the chart to your landlord.";

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

// Gate: the entry must be a single non-empty line, 1-280 characters.
// Rejecting a bad line here keeps a broken entry from ever being written.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error("entry line must be 1-280 characters and not only whitespace");
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, LINE, "utf8");
