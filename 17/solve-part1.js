import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv.length >= 2 && process.argv[2] === 'real';
consola.start(`Starting day ${day} (real: ${isReal})`);
const t = timer();

const input = +getRawData().trim();
const buffer = [0];
let pos = 0;

for (let i = 0; i < 2017; i++) {
  pos = 1 + ((pos + input) % buffer.length);
  buffer.splice(pos, 0, i + 1);
}

let answer = buffer[(pos + 1) % buffer.length];

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
