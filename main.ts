import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const line = Array.from(readFileSync(path, 'utf8')).reverse().join('');
  writeFileSync(path.split('in').join('out'), line.split('\n')
    .reverse().join('\n') + '\n'.slice(0, line.length > 0 && !line.startsWith('\n')));
}