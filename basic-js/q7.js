import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const rl = readline.createInterface({ input, output });

const number = await rl.question('Informe um número: ');

let isEven, isNegative, isZero;

isEven = number % 2 == 0 ? "par" : "impar";
isNegative = number < 0 ? "negativo" : "positivo"
isZero = (number == 0);

console.log(`${number} e ${isEven} e ${isZero ? "zero" : isNegative}`)
rl.close();