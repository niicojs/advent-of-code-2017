import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv.length >= 2 && process.argv[2] === 'real';
consola.start(`Starting day ${day} (real: ${isReal})`);
const t = timer();

const input = getRawData().trim().split(',');

let pos = [0, 0];

for (const dir of input) {
  switch (dir) {
    case 'n':
      pos[1] += 1;
      break;
    case 'ne':
      pos[0] += 0.5;
      pos[1] += 0.5;
      break;
    case 'nw':
      pos[0] -= 0.5;
      pos[1] += 0.5;
      break;
    case 's':
      pos[1] -= 1;
      break;
    case 'se':
      pos[0] += 0.5;
      pos[1] -= 0.5;
      break;
    case 'sw':
      pos[0] -= 0.5;
      pos[1] -= 0.5;
      break;
  }
}

let answer = Math.abs(Math.trunc(pos[0])) + Math.abs(Math.trunc(pos[1]));
if (Number.isInteger(pos[0]) === false && Number.isInteger(pos[1]) === false) {
  answer += 1;
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
