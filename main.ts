// A small program: read the input, solve the problem, print the answer. Every function takes plain values and
// returns plain values, so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const text = readFileSync(path, 'utf8');
  const lines = [...text].reverse().join('').split('\n').reverse();
  const out = join('/output', name.slice(0, -2) + 'out');
  writeFileSync(out, lines.join('\n') + (text.length > 0 && !text.endsWith('\n') ? '\n' : ''));
}
