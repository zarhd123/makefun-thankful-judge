import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const paragraphs: string[] = [
  "Somebody pressed a violet between these pages a long time ago, and forgot it. You found it today, when the book fell open in your hands — a small purple ghost, flat as paper, still holding its color after all these years.",
  "Whoever it was, they must have been walking home in the spring, and seen it, and thought: this is too lovely to leave behind. So they carried it here, and left it for someone they would never meet. That someone is you.",
  "The flower kept its color all this time because nobody hurried it. It waited in the dark between the pages, patient as a kept promise, for the one reader who would open the book at exactly this place. You did. And in some small way, the spring they walked through is yours now, too.",
];

const text = paragraphs.join("\n\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");
chmodSync(outPath, 0o644);
