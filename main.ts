// A small program: read the input, solve the problem, print the answer. Every function takes plain values and
// returns plain values, so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

export const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const line = Array.from(readFileSync(path, 'utf8')).reverse().join('');
      writeFileSync(join('/output', basename(path, 'in') + 'out'), line.split('\n').reverse().join('\n') + (line.length > 0 && !line.startsWith('\n') ? '\n' : ''));
}
