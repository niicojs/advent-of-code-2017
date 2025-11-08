import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
consola.start('Starting day ' + day);
const t = timer();

const str = getRawData().trim();

let answer = 0;
let depth = 0;
let in_garbage = false;
let in_escape = false;
for (let i = 0; i < str.length; i++) {
  const char = str[i];
  if (in_escape) {
    in_escape = false;
  } else if (char === '!') {
    in_escape = true;
  } else if (in_garbage) {
    if (char === '>') in_garbage = false;
  } else if (char === '{') {
    depth++;
  } else if (char === '}') {
    // End of the current group
    answer += depth;
    depth--;
  } else if (char === '<') {
    in_garbage = true;
  }
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
