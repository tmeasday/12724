#!/usr/bin/env node
// Makes a trivial (comment) change in Tile.stories.tsx to trigger a new build.

import { readFileSync, writeFileSync } from 'fs';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const storiesPath = join(__dirname, '../src/components/Tile.stories.tsx');

let source = readFileSync(storiesPath, 'utf8');

const marker = '// trivial-change:';
const newStamp = `${marker} ${Date.now()}`;

if (source.includes(marker)) {
  source = source.replace(/\/\/ trivial-change:.*/, newStamp);
} else {
  source += `\n${newStamp}\n`;
}

writeFileSync(storiesPath, source);
console.log(`Updated trivial change stamp in Tile.stories.tsx`);

execSync(`git add "${storiesPath}"`, { stdio: 'inherit' });
execSync(`git commit -m "Trivial change: ${newStamp}"`, { stdio: 'inherit' });
