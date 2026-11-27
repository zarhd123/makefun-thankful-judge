// Writes one thank-you text for the AI judge to entry.txt.
// The text must be 1–1000 Unicode code points and contain at least one
// non-whitespace character; anything else is rejected before writing.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const paragraphs: string[] = [
  "Somebody pressed a violet between these pages a long time ago, and forgot it. You found it today, when the book fell open in your hands — a small purple ghost, flat as paper, still holding its color after all these years.",
  "Whoever it was, they must have been walking home in the spring, and seen it, and thought: this is too lovely to leave behind. So they carried it here, and left it for someone they would never meet. That someone is you.",
  "The flower kept its color all this time because nobody hurried it. It waited in the dark between the pages, patient as a kept promise, for the one reader who would open the book at exactly this place. You did. And in some small way, the spring they walked through is yours now, too.",
];

const text = paragraphs.join("\n\n");

// Validate the 1–1000 code-point contract before writing anything.
const codePointCount = [...text].length;
if (codePointCount < 1 || codePointCount > 1000 || !/\S/.test(text)) {
  console.error(
    `error: entry text must be 1–1000 code points with at least one non-whitespace character (got ${codePointCount} code points)`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");
chmodSync(outPath, 0o644);
