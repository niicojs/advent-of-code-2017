import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, nums, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv.length >= 2 && process.argv[2] === 'real';
consola.start(`Starting day ${day} (real: ${isReal})`);
const t = timer();

const lines = getDataLines().map((l) => {
  const [one, two] = l.split(' <-> ');
  return [+one, nums(two)];
});

const all = new Set(lines.map(([id]) => id));

const pipes = new Map();
for (const [id, neighbors] of lines) {
  if (pipes.has(id)) {
    pipes.get(id).push(...neighbors);
  } else {
    pipes.set(id, neighbors.slice());
  }
  for (const n of neighbors) {
    if (pipes.has(n)) {
      pipes.get(n).push(id);
    } else {
      pipes.set(n, [id]);
    }
  }
}

function group(start) {
  const visited = new Set();
  function fill(id) {
    if (visited.has(id)) return;
    visited.add(id);
    if (pipes.has(id)) {
      for (const n of pipes.get(id)) {
        fill(n);
      }
    }
  }
  fill(start);
  return visited;
}

let answer = 0;

let done = new Set();
while (done.size < all.size) {
  const root = all.difference(done).keys().next().value;
  done = done.union(group(root));
  answer++;
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
