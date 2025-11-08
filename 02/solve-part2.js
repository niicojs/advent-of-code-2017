import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
consola.start('Starting day ' + day);
const t = timer();

const lines = getDataLines().map((l) => l.split(/\s+/).map(Number));

function find_even_division(line) {
  for (let i = 0; i < line.length; i++) {
    for (let j = i + 1; j < line.length; j++) {
      if (line[j] % line[i] === 0) return line[j] / line[i];
      else if (line[i] % line[j] === 0) return line[i] / line[j];
    }
  }
  throw new Error('no even division found');
}

let answer = 0;
for (const line of lines) {
  answer += find_even_division(line);
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
