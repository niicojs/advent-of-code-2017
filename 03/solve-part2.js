import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
consola.start('Starting day ' + day);
const t = timer();

let target = +getRawData().trim();

function sum(x, y) {
  let sum = 0;
  for (let dx = -1; dx <= 1; dx++) {
    for (let dy = -1; dy <= 1; dy++) {
      sum += map.get(key(x + dx, y + dy)) || 0;
    }
  }
  return sum;
}

const key = (x, y) => `${x},${y}`;
const map = new Map();
function* generate() {
  let [x, y] = [0, 0];
  map.set(key(x, y), 1);
  yield 1;
  let layer = 1;
  while (true) {
    [x, y] = [layer, -layer + 1];
    // right to top
    for (let i = 0; i < layer * 2 - 1; i++) {
      const n = sum(x, y);
      map.set(key(x, y), n);
      yield n;
      y++;
    }
    // top to left
    for (let i = 0; i < layer * 2; i++) {
      const n = sum(x, y);
      map.set(key(x, y), n);
      yield n;
      x--;
    }
    // left to bottom
    for (let i = 0; i < layer * 2; i++) {
      const n = sum(x, y);
      map.set(key(x, y), n);
      yield n;
      y--;
    }
    // bottom to right
    for (let i = 0; i <= layer * 2; i++) {
      const n = sum(x, y);
      map.set(key(x, y), n);
      yield n;
      x++;
    }
    layer++;
  }
}

let answer = 0;
for (const n of generate()) {
  answer = n;
  if (n > target) break;
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
