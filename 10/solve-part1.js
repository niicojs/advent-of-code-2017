import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, nums, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv.length >= 2 && process.argv[2] === 'real';
consola.start(`Starting day ${day} (real: ${isReal})`);
const t = timer();

const SIZE = isReal ? 256 : 5;
const lengths = nums(getRawData().trim());
let list = Array.from({ length: SIZE }, (_, i) => i);
let LENGTH = list.length;
let current = 0;
let skip = 0;

while (lengths.length) {
  const length = lengths.shift();
  if (current + length > LENGTH) {
    const pad = current;
    current = 0;
    list = list.slice(pad).concat(list.slice(0, pad));
    list.splice(current, length, ...list.slice(current, current + length).reverse());
    list = list.slice(-pad).concat(list.slice(0, -pad));
    current = pad;
  } else {
    list.splice(current, length, ...list.slice(current, current + length).reverse());
  }
  current = (current + length + skip) % LENGTH;
  skip++;

  if (!isReal) consola.info(list);
}

let answer = list.at(0) * list.at(1);

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
