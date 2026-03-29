// IMC calculator
// IMC = peso / (altura^2)

import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const rl = readline.createInterface({ input, output });

const weight = await rl.question('Informe o peso: ');
const height = await rl.question('Informe a altura: ');

let imc = weight / (height ** 2);
imc = imc.toFixed(2); 

console.log(`Seu IMC e: ${imc}`);

rl.close();