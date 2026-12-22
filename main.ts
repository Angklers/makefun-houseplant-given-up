import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The houseplant has made its peace with the windowsill.
const line =
  "I've stopped leaning toward the light. If you wanted a plant with hope, you should water the one you have.";

console.log(line);

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
} catch {
  // Printing the line is the entry; the file copy is best-effort.
}
