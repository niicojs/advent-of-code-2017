import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, nums, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv.length >= 2 && process.argv[2] === 'real';
consola.start(`Starting day ${day} (real: ${isReal})`);
const t = timer();

const values = getDataLines().map(nums);

let [best, answer] = [0, 0];

function build(current, left, strength) {
  const lastPort = current.at(-1)[1];
  const possible = left.filter((v) => v[0] === lastPort || v[1] === lastPort);
  if (possible.length === 0) {
    if (current.length >= best) {
      if (current.length > best || strength > answer) {
        best = current.length;
        answer = strength;
      }
    }
  } else {
    for (let i = 0; i < possible.length; i++) {
      let [a, b] = possible[i];
      const taken = left.findIndex((v) => v[0] === a && v[1] === b);
      if (b === lastPort) [a, b] = [b, a];
      const newLeft = left.filter((_, idx) => idx !== taken);
      build([...current, [a, b]], newLeft, strength + a + b);
    }
  }
}

build([[0, 0]], values, 0);

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
