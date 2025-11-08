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
const childmap = new Map();
for (const [name, , children] of lines) {
  if (!children) continue;
  childmap.set(name, children);
  for (const c of children) {
    parents.set(c, name);
  }
}

function get_weight(name) {
  const [, val, children] = lines.find((l) => l[0] === name);
  if (!children) return val;
  let total = val;
  for (const c of children) {
    total += get_weight(c);
  }
  return total;
}

let top = lines[0][0];
while (parents.has(top)) {
  top = parents.get(top);
}

function fix_weight(name) {
  const children = childmap.get(name);
  if (!children) return 0;
  const weight = children.map((c) => get_weight(c));
  if (new Set(weight).size === 1) return 0;

  let i = 1;
  while (i < weight.length) {
    if (weight[i] !== weight[0]) {
      let check = weight.length - 1;
      if (check === i) check--;
      if (weight[check] === weight[i]) i = 0;
      break;
    }
    i++;
  }
  // consola.log(i, children[i], weight[i], weight);
  let fix = fix_weight(children[i]);
  if (fix) return fix;
  fix = weight[(i + 1) % weight.length] - weight[i];
  const [, val] = lines.find((l) => l[0] === children[i]);
  return val + fix;
}

let answer = fix_weight(top);

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
