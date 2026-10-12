#!/usr/bin/env node
// Runs `npx chromatic@latest` with CHROMATIC_INDEX_URL derived from flags.
//
// Usage:
//   node scripts/chromatic-run.js [--staging | --pr=<number>] [...chromatic args]
//
// Flags (consumed by this script, not forwarded):
//   --staging        sets CHROMATIC_INDEX_URL=https://www.staging-chromatic.com
//   --pr=<number>    sets CHROMATIC_INDEX_URL=https://chromatic-www-pr-<number>.herokuapp.com
//   (default)        CHROMATIC_INDEX_URL is left unset

import { spawnSync } from 'child_process';

const args = process.argv.slice(2);
const passThrough = [];
let indexUrl = null;

for (const arg of args) {
  if (arg === '--staging') {
    indexUrl = 'https://www.staging-chromatic.com';
  } else if (arg.startsWith('--pr=')) {
    const pr = arg.slice('--pr='.length);
    indexUrl = `https://chromatic-www-pr-${pr}.herokuapp.com`;
  } else {
    passThrough.push(arg);
  }
}

const env = { ...process.env };
if (indexUrl) {
  env.CHROMATIC_INDEX_URL = indexUrl;
  console.log(`CHROMATIC_INDEX_URL=${indexUrl}`);
} else {
  console.log('CHROMATIC_INDEX_URL not set (using default)');
}

const result = spawnSync('npx', ['chromatic@latest', ...passThrough], {
  env,
  stdio: 'inherit',
  shell: false,
});

process.exit(result.status ?? 1);
