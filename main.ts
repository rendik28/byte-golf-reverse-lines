// SPDX-License-Identifier: Unlicense
// SPDX-License-Identifier: Unlicense

import fs from 'node:fs';
import path from 'node:path';

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of fs.existsSync(INPUT) ? fs.readdirSync(INPUT).sort() : []) {
  const input = path.resolve(path.join(INPUT, name));
  const line = Array.
  from(fs.readFileSync(input, 'utf8')).reverse().join('');
  fs.writeFileSync(input.split('in').join('out'), line.length > 0 && !line.startsWith('\n') ? line.split('\n').reverse().join('\n') + '\n' : line.split('\n').reverse().join('\n'));
}
