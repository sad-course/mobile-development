import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const rl = readline.createInterface({ input, output });
let oper1, oper2;

console.log("|-------------------------|")
console.log("|-------CALCULADORA-------|")
console.log("|-------------------------|")

const operation = await rl.question("Insira a operação: ");
let operands = operation.replaceAll(" ", "").split(/\D/gm).map(Number);

[oper1, oper2] = [...operands];

let operator = operation.replaceAll(" ","").match(/\W/gm)[0];

let result;
switch(operator){
    case "+":
        result = oper1 + oper2;
    break;
    case "-":
        result = oper1 - oper2;
    break;
    case "*":
        result = oper1 * oper2;
    break;
    case "/":
        result = oper1 / oper2;
    break;
}
console.log(`${oper1} ${operator} ${oper2} = ${result}`)

rl.close()