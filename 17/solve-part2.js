import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv.length >= 2 && process.argv[2] === 'real';
consola.start(`Starting day ${day} (real: ${isReal})`);
const t = timer();

const input = +getRawData().trim();
let buffer_length = 1;
let pos = 0;
let answer = 0;

for (let i = 0; i < 50_000_000; i++) {
  pos = 1 + ((pos + input) % buffer_length);
  buffer_length++;
  if (pos === 1) answer = i + 1;
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
