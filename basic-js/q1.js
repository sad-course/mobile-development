// Fahrenheit converter
// F = C * 9/5 + 32
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const rl = readline.createInterface({ input, output });

const celsiusDegree = await rl.question('Digite a temperatura: ');

const fahrenheitDegree = celsiusDegree * 9/5 + 32;

console.log(`${celsiusDegree} equivale a ${fahrenheitDegree}ºF`);

rl.close();   