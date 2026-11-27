import fs from "node:fs";
import path from "node:path";
import { MemoriesWall } from "./MemoriesWall";

const DIR = path.join(process.cwd(), "public", "images", "memories");
const BOARD_SIZE = 36;

export function MemoriesBoard({ title, text, alt, all }: { title: string; text: string; alt: string; all: string }) {
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".webp")).sort();
  // Evenly spaced picks for the board; the full set opens in the viewer.
  const boardIdx: number[] = [];
  let last = -1;
  files.forEach((_, i) => {
    const slot = Math.floor((i * BOARD_SIZE) / files.length);
    if (slot !== last) {
      boardIdx.push(i);
      last = slot;
    }
  });
  return <MemoriesWall title={title} text={text} alt={alt} all={all} files={files} boardIdx={boardIdx} />;
}
