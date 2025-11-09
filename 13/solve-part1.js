import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, nums, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv.length >= 2 && process.argv[2] === 'real';
consola.start(`Starting day ${day} (real: ${isReal})`);
const t = timer();

const values = getDataLines().map(nums);
const proxy = new Map(values);
const max = Math.max(...proxy.keys());

let answer = 0;
for (let t = 0; t <= max; t++) {
  const depth = proxy.get(t);
  if (!depth) continue;
  if (t % (2 * (depth - 1)) === 0) answer += t * depth;
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
