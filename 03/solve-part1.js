import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
consola.start('Starting day ' + day);
const t = timer();

let target = +getRawData().trim();

function* corners() {
  yield [1, 1, 1, 1, 1];
  let layer = 1;
  while (true) {
    const sideLen = layer * 2 + 1;
    const max = sideLen ** 2;
    yield [layer, max - 3 * (sideLen - 1), max - 2 * (sideLen - 1), max - (sideLen - 1), max];
    layer++;
  }
}

let answer = 0;
for (const corner of corners()) {
  if (corner[4] >= target) {
    const layer = corner[0];
    let i = 1;
    while (corner[i] < target) i++;
    if (i === 1) {
      target += corner[2] - corner[1];
      i++;
    }
    const middle = corner[i - 1] + (corner[i] - corner[i - 1]) / 2;
    answer = layer + Math.abs(target - middle);
    break;
  }
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
