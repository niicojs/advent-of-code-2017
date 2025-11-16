import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, nums, timer } from '../utils.ts';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv.length >= 2 && process.argv[2] === 'real';
consola.start(`Starting day ${day} (real: ${isReal})`);
const t = timer();

const lines = getDataLines();
const first = lines.shift();
let state = first.slice('Begin in state '.length, -1);
const second = lines.shift();
const steps = nums(second)[0];

const program = {};
let [current_state, current_value] = [null, 0];

for (const line of lines) {
  if (line.startsWith('In state ')) {
    current_state = line.slice('In state '.length, -1);
    program[current_state] = {};
  } else if (line.includes('If the current value is ')) {
    current_value = nums(line)[0];
    program[current_state][current_value] = {};
  } else if (line.includes('- Write the value ')) {
    const write_value = nums(line)[0];
    program[current_state][current_value]['write'] = write_value;
  } else if (line.includes('- Move one slot to the ')) {
    const dir = line.includes('right') ? 1 : -1;
    program[current_state][current_value]['move'] = dir;
  } else if (line.includes('- Continue with state ')) {
    const next_state = line.slice(line.indexOf('state ') + 'state '.length, -1);
    program[current_state][current_value]['next_state'] = next_state;
  }
}

const memory = {};
let cursor = 0;

for (let i = 0; i < steps; i++) {
  let val = memory[cursor] || 0;
  const instruction = program[state][val];
  memory[cursor] = instruction['write'];
  cursor += instruction['move'];
  state = instruction['next_state'];
}

let answer = Array.from(Object.values(memory)).reduce((a, b) => a + b, 0);

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
