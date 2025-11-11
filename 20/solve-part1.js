import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, nums, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv.length >= 2 && process.argv[2] === 'real';
consola.start(`Starting day ${day} (real: ${isReal})`);
const t = timer();

const particles = getDataLines()
  .map(nums)
  .map(([x, y, z, vx, vy, vz, ax, ay, az], idx) => ({ idx, x, y, z, vx, vy, vz, ax, ay, az, dist: 0 }));

function step(p) {
  p.vx += p.ax;
  p.vy += p.ay;
  p.vz += p.az;
  p.x += p.vx;
  p.y += p.vy;
  p.z += p.vz;
}

for (let i = 0; i < 1_000; i++) {
  for (const p of particles) {
    step(p);
  }
}

for (const p of particles) {
  p.dist = Math.abs(p.x) + Math.abs(p.y) + Math.abs(p.z);
}

let answer = particles.sort((a, b) => a.dist - b.dist).at(0).idx;

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
