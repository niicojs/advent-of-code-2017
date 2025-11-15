import { consola } from 'consola';
import clipboard from 'clipboardy';
import { enumGrid, getCurrentDay, getDataLines, printGrid, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv.length >= 2 && process.argv[2] === 'real';
consola.start(`Starting day ${day} (real: ${isReal})`);
const t = timer();

function parsePattern(pattern) {
  return pattern.split('/').map((line) => line.split(''));
}

function flipHorizontal(grid) {
  return grid.map((row) => row.slice().reverse());
}

function flipVertical(grid) {
  return grid.slice().reverse();
}

function rotateRight(grid) {
  const size = grid.length;
  const newGrid = Array.from({ length: size }, () => Array(size).fill('.'));
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      newGrid[x][size - 1 - y] = grid[y][x];
    }
  }
  return newGrid;
}

function rotateTimes(grid, times) {
  let result = grid;
  for (let i = 0; i < times; i++) {
    result = rotateRight(result);
  }
  return result;
}

function gridMatch(grid1, grid2) {
  const size = grid1.length;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (grid1[y][x] !== grid2[y][x]) {
        return false;
      }
    }
  }
  return true;
}

const lines = getDataLines()
  .map((l) => l.split(' => '))
  .map(([from, to]) => [parsePattern(from), parsePattern(to)]);

const patterns2 = [];
const patterns3 = [];
for (const [from, to] of lines) {
  const patterns = from.length === 2 ? patterns2 : patterns3;
  patterns.push({ from, to });
  const h_flipped = flipHorizontal(from);
  if (!patterns.some((p) => gridMatch(p.from, h_flipped))) patterns.push({ from: h_flipped, to });
  const v_flipped = flipVertical(from);
  if (!patterns.some((p) => gridMatch(p.from, v_flipped))) patterns.push({ from: v_flipped, to });
  const r1 = rotateTimes(from, 1);
  if (!patterns.some((p) => gridMatch(p.from, r1))) patterns.push({ from: r1, to });
  const r2 = rotateTimes(from, 2);
  if (!patterns.some((p) => gridMatch(p.from, r2))) patterns.push({ from: r2, to });
  const r3 = rotateTimes(from, 3);
  if (!patterns.some((p) => gridMatch(p.from, r3))) patterns.push({ from: r3, to });
  const r2_h = flipHorizontal(r2);
  if (!patterns.some((p) => gridMatch(p.from, r2_h))) patterns.push({ from: r2_h, to });
  const r1_h = flipHorizontal(r1);
  if (!patterns.some((p) => gridMatch(p.from, r1_h))) patterns.push({ from: r1_h, to });
  const r3_h = flipHorizontal(r3);
  if (!patterns.some((p) => gridMatch(p.from, r3_h))) patterns.push({ from: r3_h, to });
}

function step(grid) {
  const newGrid = [];
  const size = grid.length;
  const blockSize = size % 2 === 0 ? 2 : 3;
  const newBlockSize = blockSize + 1;

  for (let by = 0; by < size; by += blockSize) {
    for (let bx = 0; bx < size; bx += blockSize) {
      // Extract block
      let block = [];
      for (let y = 0; y < blockSize; y++) {
        const row = [];
        for (let x = 0; x < blockSize; x++) {
          row.push(grid[by + y][bx + x]);
        }
        block.push(row);
      }
      // Find matching pattern
      const patterns = blockSize === 2 ? patterns2 : patterns3;
      const pattern = patterns.find((p) => gridMatch(p.from, block));
      if (!pattern) {
        printGrid(block);
        throw new Error('No matching pattern found');
      }
      block = pattern.to;
      // Place new block in newGrid
      for (let y = 0; y < newBlockSize; y++) {
        const dy = (by / blockSize) * newBlockSize;
        if (!newGrid[dy + y]) {
          newGrid[dy + y] = [];
        }
        for (let x = 0; x < newBlockSize; x++) {
          const dx = (bx / blockSize) * newBlockSize;
          newGrid[dy + y][dx + x] = block[y][x];
        }
      }
    }
  }

  return newGrid;
}

const pattern = `.#./..#/###`;

let grid = parsePattern(pattern);
for (let i = 0; i < 18; i++) {
  grid = step(grid);
}

let answer = 0;
for (const { cell } of enumGrid(grid)) {
  if (cell === '#') answer++;
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
