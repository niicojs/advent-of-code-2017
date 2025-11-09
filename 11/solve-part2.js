import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv.length >= 2 && process.argv[2] === 'real';
consola.start(`Starting day ${day} (real: ${isReal})`);
const t = timer();

const input = getRawData().trim().split(',');

function distance([x, y]) {
  let d = Math.abs(Math.trunc(x)) + Math.abs(Math.trunc(y));
  if (Number.isInteger(x) === false && Number.isInteger(y) === false) {
    d += 1;
  }
  return d;
}

let pos = [0, 0];
let answer = 0;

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
  answer = Math.max(answer, distance(pos));
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
