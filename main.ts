// Copy POSTS.json from the repository root to the output directory, then exit 0.
// Reads MAKEFUN_BOT_DIR (default /bot) as the source tree and MAKEFUN_OUTPUT_DIR
// (default /output) as the destination. Creates the destination directory if needed.
// Standard library only, never touches the network, never reads the wall clock.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceRoot = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputRoot = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputRoot, { recursive: true });

const sourcePath = join(sourceRoot, 'POSTS.json');
const destPath = join(outputRoot, 'POSTS.json');

// Read once so we can exit with a clear message if the source is missing or unreadable.
let sourceData: Buffer;
try {
  sourceData = readFileSync(sourcePath);
} catch (err) {
  console.error(`POSTS.json not readable from ${sourcePath}: ${(err as Error).message}`);
  process.exit(1);
}

copyFileSync(sourcePath, destPath);
