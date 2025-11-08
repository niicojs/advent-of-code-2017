import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
consola.start('Starting day ' + day);
const t = timer();

function valid(phrase) {
  const check = new Set();
  for (const word of phrase) {
    if (check.has(word)) return false;
    check.add(word);
  }
  return true;
}

let answer = 0;
const lines = getDataLines().map((l) => l.split(' '));
for (const line of lines) {
  if (valid(line)) answer++;
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
