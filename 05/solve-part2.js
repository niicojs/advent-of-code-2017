import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
consola.start('Starting day ' + day);
const t = timer();

const numbers = getDataLines().map(Number);

let offset = 0;
let step = 0;
while (true) {
  const jump = numbers[offset];
  if (jump >= 3) numbers[offset]--;
  else numbers[offset]++;
  offset += jump;
  step++;
  if (offset < 0 || offset >= numbers.length) break;
}

let answer = step;

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
