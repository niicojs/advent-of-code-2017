import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, nums, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv.length >= 2 && process.argv[2] === 'real';
consola.start(`Starting day ${day} (real: ${isReal})`);
const t = timer();

const values = getDataLines().map(nums).flat();

function* generator(type, start) {
  const factor = type === 'A' ? 16807 : 48271;
  let val = start;
  while (true) {
    val = (val * factor) % 2147483647;
    if (type === 'A' && val % 4 !== 0) continue;
    if (type === 'B' && val % 8 !== 0) continue;
    yield val;
  }
}

function* pair_gen() {
  const genA = generator('A', values[0]);
  const genB = generator('B', values[1]);

  while (true) {
    const a = genA.next().value;
    const b = genB.next().value;
    yield [a, b, (a & 0xffff) === (b & 0xffff)];
  }
}

let answer = 0;
let [i, max] = [0, 5_000_000];
for (const [, , eq] of pair_gen()) {
  if (eq) answer++;
  if (++i >= max) break;
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
