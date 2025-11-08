import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, nums, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
consola.start('Starting day ' + day);
const t = timer();

let blocks = nums(getRawData().trim());

let answer = 0;

function find_max_index(bank) {
  let [max, idx_max] = [-1, -1];
  for (let i = 0; i < bank.length; i++) {
    if (bank[i] > max) [max, idx_max] = [bank[i], i];
  }
  return idx_max;
}

function reorder(bank) {
  let idx = find_max_index(bank);
  let blocks = bank[idx];
  bank[idx] = 0;

  while (blocks > 0) {
    idx = (idx + 1) % bank.length;
    bank[idx]++;
    blocks--;
  }

  return bank;
}

const seen = new Set();
while (true) {
  const state = blocks.join(',');
  if (seen.has(state)) break;
  seen.add(state);
  blocks = reorder(blocks);
  answer++;
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
