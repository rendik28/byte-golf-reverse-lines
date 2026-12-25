// returns plain values, so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const rows = Array.from
    (readFileSync(path, 'utf8')).reverse().join('');
  writeFileSync(join('/output', basename(path, 'in') + 'out'), rows.length > 0 && !rows.startsWith('\n') ? rows.split('\n').reverse().join('\n') + '\n' : rows.split('\n').reverse().join('\n'));
}