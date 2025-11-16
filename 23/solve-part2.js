import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv.length >= 2 && process.argv[2] === 'real';
consola.start(`Starting day ${day} (real: ${isReal})`);
const t = timer();

function run() {
  let [b, c, f, g, h] = [0, 0, 0, 0, 0];

  b = c = 65;
  b = b * 100 + 100000;
  c = b + 17000;
  do {
    f = 1;
    for (let d = 2; d * d < b; ++d) {
      if (b % d === 0) {
        f = 0;
        break;
      }
    }
    if (f === 0) h++;
    g = b - c;
    b += 17;
  } while (g !== 0);

  return h;
}

let answer = run();

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
