import { consola } from 'consola';
import clipboard from 'clipboardy';
import { enumGrid, getCurrentDay, getDataLines, getGrid, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv.length >= 2 && process.argv[2] === 'real';
consola.start(`Starting day ${day} (real: ${isReal})`);
const t = timer();

const grid = getGrid(getDataLines());

const key = (x, y) => `${x},${y}`;
const map = new Map();
for (const { x, y, cell } of enumGrid(grid)) {
  map.set(key(x, y), cell);
}

let [x, y] = [Math.floor(grid[0].length / 2), Math.floor(grid.length / 2)];
const dir = [0, -1]; // up

const turnLeft = () => {
  const [dx, dy] = dir;
  dir[0] = dy;
  dir[1] = -dx;
};

const turnRight = () => {
  const [dx, dy] = dir;
  dir[0] = -dy;
  dir[1] = dx;
};

let answer = 0;
function step() {
  const v = map.get(key(x, y)) || '.';
  if (v === '#') {
    turnRight();
    map.set(key(x, y), '.');
  } else {
    turnLeft();
    map.set(key(x, y), '#');
    answer++;
  }
  x += dir[0];
  y += dir[1];
}

for (let i = 0; i < 10_000; i++) step();

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
