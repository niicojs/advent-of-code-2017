import { consola } from 'consola';
import clipboard from 'clipboardy';
import TinyQueue from 'tinyqueue';
import {
  getCurrentDay,
  getDataLines,
  getDirectNeighbors,
  getGrid,
  getRawData,
  inGridRange,
  nums,
  timer,
} from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
consola.start('Starting day ' + day);
const t = timer();

const lines = getDataLines().map((l) => {
  const [one, two] = l.split(' if ');
  const [, name, op, val] = one.match(/(\w+) (inc|dec) (-?\d+)/);
  const [, varname, cmp, n] = two.match(/(\w+) (.+) (-?\d+)/);
  return { operation: { name, op, val: Number(val) }, condition: { varname, cmp, n: Number(n) } };
});

const registers = {};
let max = 0;

function check({ varname, cmp, n }) {
  const value = registers[varname] || 0;
  switch (cmp) {
    case '==':
      return value === n;
    case '!=':
      return value !== n;
    case '>=':
      return value >= n;
    case '<=':
      return value <= n;
    case '>':
      return value > n;
    case '<':
      return value < n;
  }
}

function execute({ name, op, val }) {
  const current = registers[name] || 0;
  switch (op) {
    case 'inc':
      registers[name] = current + val;
      break;
    case 'dec':
      registers[name] = current - val;
      break;
  }
  if (registers[name] > max) max = registers[name];
}

for (const { operation, condition } of lines) {
  if (check(condition)) {
    execute(operation);
  }
}

let answer = max;

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
