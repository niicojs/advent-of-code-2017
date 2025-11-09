import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, nums, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv.length >= 2 && process.argv[2] === 'real';
consola.start(`Starting day ${day} (real: ${isReal})`);
const t = timer();

const input = getRawData().trim().split(',');
let dancers = (isReal ? 'abcdefghijklmnop' : 'abcde').split('');

let [idx, remaining] = [0, 1_000_000_000];
let loop_found = false;
const done = new Map();
while (remaining > 0) {
  if (!loop_found && done.has(dancers.join(''))) {
    const loop = idx - done.get(dancers.join(''));
    consola.info('Found loop of length', loop);
    remaining = (1_000_000_000 - idx) % loop;
    loop_found = true;
  }
  done.set(dancers.join(''), idx);
  idx++;
  remaining--;

  for (const move of input) {
    if (move[0] === 's') {
      const count = +move.slice(1);
      dancers = dancers.slice(-count).concat(dancers.slice(0, -count));
    } else if (move[0] === 'x') {
      const [a, b] = nums(move.slice(1));
      const temp = dancers[a];
      dancers[a] = dancers[b];
      dancers[b] = temp;
    } else if (move[0] === 'p') {
      const [a, b] = move.slice(1).split('/');
      const indexA = dancers.indexOf(a);
      const indexB = dancers.indexOf(b);
      const temp = dancers[indexA];
      dancers[indexA] = dancers[indexB];
      dancers[indexB] = temp;
    }
  }
}

let answer = dancers.join('');

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
