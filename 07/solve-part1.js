import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
consola.start('Starting day ' + day);
const t = timer();

const lines = getDataLines().map((l) => {
  const [one, two] = l.split(' -> ');
  const [, name, val] = one.match(/(\w+)\s+\((\d+)\)/);
  if (!two) return [name, +val];
  return [name, +val, two.split(', ')];
});

const parents = new Map();
for (const [name, , children] of lines) {
  if (!children) continue;
  for (const c of children) {
    parents.set(c, name);
  }
}

let top = lines[0][0];
while (parents.has(top)) {
  top = parents.get(top);
}

let answer = top;

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
