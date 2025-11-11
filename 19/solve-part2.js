import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, getGrid, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv.length >= 2 && process.argv[2] === 'real';
consola.start(`Starting day ${day} (real: ${isReal})`);
const t = timer();

const grid = getGrid(getDataLines());

const find_start = () => grid[0].indexOf('|');

const pos = [find_start(), 0];
const W = grid[0].length;
const H = grid.length;

function walk([x, y], [dx, dy], steps = 0) {
  while (true) {
    const cell = grid[y][x];
    if (cell === ' ') return steps;
    steps++;
    if (['|', '-'].includes(cell) || (cell >= 'A' && cell <= 'Z')) {
      [x, y] = [x + dx, y + dy];
    } else if (cell === '+') {
      if (dx !== 0) {
        if (y === 0 || grid[y - 1][x] === ' ') {
          return walk([x, y + 1], [0, 1], steps);
        } else if (y === H - 1 || grid[y + 1][x] === ' ') {
          return walk([x, y - 1], [0, -1], steps);
        }
      } else {
        if (x === 0 || grid[y][x - 1] === ' ') {
          return walk([x + 1, y], [1, 0], steps);
        } else if (x === W - 1 || grid[y][x + 1] === ' ') {
          return walk([x - 1, y], [-1, 0], steps);
        }
      }
    }
  }
}

const answer = walk(pos, [0, 1]);

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
