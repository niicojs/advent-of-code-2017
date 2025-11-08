import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
consola.start('Starting day ' + day);
const t = timer();

const numbers = getRawData().trim().split('').map(Number);

let answer = 0;
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] === numbers[(i + 1) % numbers.length]) answer += numbers[i];
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
