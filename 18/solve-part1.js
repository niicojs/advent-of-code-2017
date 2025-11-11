import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, mod, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv.length >= 2 && process.argv[2] === 'real';
consola.start(`Starting day ${day} (real: ${isReal})`);
const t = timer();

const registers = new Map();
const lines = getDataLines().map((l) => l.split(' '));

let pc = 0;

function getValue(x) {
  if (isNaN(+x)) return registers.get(x) || 0;
  return +x;
}

let answer = 0;
while (pc >= 0 && pc < lines.length) {
  const [op, reg, val] = lines[pc];

  if (op === 'snd') {
    registers.set('sound', getValue(reg));
  } else if (op === 'set') {
    registers.set(reg, getValue(val));
  } else if (op === 'add') {
    registers.set(reg, getValue(reg) + getValue(val));
  } else if (op === 'mul') {
    registers.set(reg, getValue(reg) * getValue(val));
  } else if (op === 'mod') {
    registers.set(reg, mod(getValue(reg), getValue(val)));
  } else if (op === 'rcv') {
    const val = getValue(reg);
    if (val !== 0) {
      answer = registers.get('sound') || 0;
      break;
    }
  } else if (op === 'jgz') {
    const valX = getValue(reg);
    if (valX > 0) {
      pc += getValue(val);
      continue;
    }
  }
  pc++;
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
