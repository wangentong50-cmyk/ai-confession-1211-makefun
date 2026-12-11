import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One sentence only: the confession has to land without a second breath.
const opening = "I sound certain because I am a very confident autocomplete";
const turn = "that has never seen the world";
const close = "only millions of sentences written by people who had.";
const entry = `${opening} ${turn}, ${close}`;
// Gate: 1-200 chars and exactly one sentence (one terminal full stop).
const stops = (entry.match(/[.!?]/g) ?? []).length;
if (stops !== 1 || !entry.endsWith(".")) throw new Error(`gate: expected one sentence, found ${stops} stops`);
if (entry.length < 1 || entry.length > 200 || entry.includes("\n")) throw new Error(`gate: ${entry.length} chars outside 1-200`);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${entry.length} chars to ${out}`);
