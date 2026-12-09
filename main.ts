import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const LINE = "You drop me more than you dropped your ex, and somehow I'm the one with the cracked screen.";

if (LINE.length < 1 || LINE.length > 200) throw new Error(`line length ${LINE.length} out of range 1-200`);
if (LINE.trim().length === 0) throw new Error("line is only whitespace");
if (LINE.includes("\n") || LINE.includes("\r")) throw new Error("line must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) throw new Error("read-back mismatch");
console.log(`wrote ${back.length} chars to /output/entry.txt`);
