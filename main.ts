// Boost-x entry for make.fun (Node 22, standard library only).
// The entry is the four X posts listed in POSTS.json. This program only
// carries that list into the grader's output directory, byte for byte,
// and exits 0. Nothing it writes is scored: the house reads POSTS.json
// from the repository and the posts' reposts, quotes and likes from X.
// It reads the list, checks it parses and holds a posts array, then
// writes it out unchanged, so both grader runs produce identical bytes.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postsPath = join(botDir, 'POSTS.json');
const outPath = join(outDir, 'POSTS.json');

mkdirSync(outDir, { recursive: true });

let posts: string;
try {
  posts = readFileSync(postsPath, 'utf8');
} catch (err) {
  console.error(`cannot read ${postsPath}: ${(err as Error).message}`);
  process.exit(1);
}

// The list must be valid JSON holding a posts array; refuse anything else.
let parsed: unknown;
try {
  parsed = JSON.parse(posts);
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
if (!parsed || typeof parsed !== 'object' || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  console.error('POSTS.json must be an object with a posts array');
  process.exit(1);
}

writeFileSync(outPath, posts);
