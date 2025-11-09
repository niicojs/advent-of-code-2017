import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, chunk, timer, getDirectNeighbors, inGridRange } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv.length >= 2 && process.argv[2] === 'real';
consola.start(`Starting day ${day} (real: ${isReal})`);
const t = timer();

function knot_hash(input) {
  const SIZE = 256;
  const init_lengths = input
    .trim()
    .split('')
    .map((c) => c.charCodeAt(0));
  init_lengths.push(17, 31, 73, 47, 23);
  let list = Array.from({ length: SIZE }, (_, i) => i);
  let LENGTH = list.length;

  let current = 0;
  let skip = 0;

  for (let round = 0; round < 64; round++) {
    let lengths = init_lengths.slice();
    while (lengths.length) {
      const length = lengths.shift();
      if (current + length > LENGTH) {
        const pad = current;
        current = 0;
        list = list.slice(pad).concat(list.slice(0, pad));
        list.splice(current, length, ...list.slice(current, current + length).reverse());
        list = list.slice(-pad).concat(list.slice(0, -pad));
        current = pad;
      } else {
        list.splice(current, length, ...list.slice(current, current + length).reverse());
      }
      current = (current + length + skip) % LENGTH;
      skip++;
    }
  }

  const res = chunk(list, 16).map((arr) => {
    return arr.reduce((acc, n) => acc ^ n, 0);
  });

  return res.map((n) => n.toString(16).padStart(2, '0')).join('');
}

const input = getRawData().trim();

const SIZE = 128;
const grid = [];
for (let r = 0; r < SIZE; r++) {
  const h = knot_hash(`${input}-${r}`);
  const binary = h
    .split('')
    .map((c) => parseInt(c, 16).toString(2).padStart(4, '0'))
    .join('');
  grid.push(binary.split('').map((c) => +c));
}

const visited = new Set();

function fill(x, y) {
  visited.add(`${x},${y}`);
  getDirectNeighbors(x, y)
    .filter(([nx, ny]) => inGridRange(grid, nx, ny) && grid[ny][nx] === 1 && !visited.has(`${nx},${ny}`))
    .forEach(([nx, ny]) => fill(nx, ny));
}

let answer = 0;
for (let y = 0; y < SIZE; y++) {
  for (let x = 0; x < SIZE; x++) {
    if (grid[y][x] === 0) continue;
    if (visited.has(`${x},${y}`)) continue;
    fill(x, y);
    answer++;
  }
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
