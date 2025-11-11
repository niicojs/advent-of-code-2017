import { consola } from 'consola';
import clipboard from 'clipboardy';
import {  getCurrentDay, getDataLines, nums, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv.length >= 2 && process.argv[2] === 'real';
consola.start(`Starting day ${day} (real: ${isReal})`);
const t = timer();

let particles = getDataLines()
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
  let remove = [];
  for (let j = 0; j < particles.length; j++) {
    for (let k = j + 1; k < particles.length; k++) {
      if (particles[j].x === particles[k].x && particles[j].y === particles[k].y && particles[j].z === particles[k].z) {
        remove.push(particles[j].idx);
        remove.push(particles[k].idx);
      }
    }
  }
  particles = particles.filter((p) => !remove.includes(p.idx));
}

let answer = particles.length;

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
