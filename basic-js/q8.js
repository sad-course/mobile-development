import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const rl = readline.createInterface({ input, output });

let number = await rl.question('Informe um número: ');

number = parseInt(number);

switch(number){
    case 1:
        console.log("Domingo");
    break;
    case 2:
        console.log("Segunda-feira");
    break;
    case 3:
        console.log("Terça-feira");
    break;
    case 4:
        console.log("Quarta-feira");
    break;
    case 5:
        console.log("Quinta-feira");
    break;
    case 6:
        console.log("Sexta-feira");
    break;
    case 7:
        console.log("Sábado");
    break;
    default:
        console.log("Dia inválido")

}

rl.close();