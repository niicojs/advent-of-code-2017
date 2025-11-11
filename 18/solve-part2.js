import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, mod, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv.length >= 2 && process.argv[2] === 'real';
consola.start(`Starting day ${day} (real: ${isReal})`);
const t = timer();

const instructions = getDataLines().map((l) => l.split(' '));

const program_a = {
  name: 'A',
  registers: new Map([['p', 0]]),
  pc: 0,
  inputs: [],
  sent: 0,
  waiting: false,
};

const program_b = {
  name: 'B',
  registers: new Map([['p', 1]]),
  pc: 0,
  inputs: [],
  sent: 0,
  waiting: false,
};

function run(program) {
  const { registers, inputs } = program;
  function getValue(x) {
    if (isNaN(+x)) return registers.get(x) || 0;
    return +x;
  }

  while (program.pc >= 0 && program.pc < instructions.length) {
    const [op, reg, val] = instructions[program.pc];

    if (op === 'snd') {
      const val = getValue(reg);
      program.sent++;
      program.pc++;
      return val;
    } else if (op === 'set') {
      registers.set(reg, getValue(val));
    } else if (op === 'add') {
      registers.set(reg, getValue(reg) + getValue(val));
    } else if (op === 'mul') {
      registers.set(reg, getValue(reg) * getValue(val));
    } else if (op === 'mod') {
      registers.set(reg, mod(getValue(reg), getValue(val)));
    } else if (op === 'rcv') {
      if (inputs.length > 0) {
        registers.set(reg, inputs.shift());
        program.waiting = false;
      } else {
        program.waiting = true;
        return undefined;
      }
    } else if (op === 'jgz') {
      const valX = getValue(reg);
      if (valX > 0) {
        program.pc += getValue(val);
        continue;
      }
    } else {
      throw new Error(`Unknown op: ${op}`);
    }
    program.pc++;
  }
}

let [from_a, from_b] = [undefined, undefined];
while (true) {
  from_a = run(program_a);
  if (from_a !== undefined) program_b.inputs.push(from_a);

  from_b = run(program_b);
  if (from_b !== undefined) program_a.inputs.push(from_b);

  if (program_a.waiting && program_b.waiting && program_a.inputs.length === 0 && program_b.inputs.length === 0) break;
}

consola.info('A, reg c', program_a.registers.get('c'));
consola.info('B, reg c', program_b.registers.get('c'));

const answer = program_b.sent;

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
