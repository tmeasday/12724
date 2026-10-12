#!/usr/bin/env node
// Picks a random Shape export and sets its default color to a random hex value.

import { readFileSync, writeFileSync } from 'fs';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const shapesPath = join(__dirname, '../src/components/Shapes.tsx');

const randomHex = () =>
  '#' +
  Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padStart(6, '0')
    .toUpperCase();

// Match lines like: color="#RRGGBB"  inside component JSX defaults
const colorPattern = /color="(#[0-9A-Fa-f]{6})"/g;

let source = readFileSync(shapesPath, 'utf8');

const matches = [...source.matchAll(colorPattern)];
if (!matches.length) {
  console.error('No color attributes found in Shapes.tsx');
  process.exit(1);
}

// Pick one at random
const target = matches[Math.floor(Math.random() * matches.length)];
const [fullMatch, oldColor] = target;
const newColor = randomHex();

// Only replace the first occurrence of that exact match to be surgical
source = source.replace(fullMatch, fullMatch.replace(oldColor, newColor));

writeFileSync(shapesPath, source);
console.log(`Changed ${oldColor} → ${newColor} in Shapes.tsx`);

execSync(`git add "${shapesPath}"`, { stdio: 'inherit' });
execSync(`git commit -m "Random color change: ${oldColor} → ${newColor}"`, { stdio: 'inherit' });
