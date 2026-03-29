// IMC calculator
// IMC = peso / (altura^2)

import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const rl = readline.createInterface({ input, output });

const weight = await rl.question('Informe o peso: ');
const height = await rl.question('Informe a altura: ');

let imc = weight / (height ** 2);
imc = imc.toFixed(2); 

let classification;
if (imc < 18.5){
    classification="Abaixo do peso";
}else{
    if (18.5 <= imc <= 24.9){
        classification="Normal";
    }
    if (25.9 <= imc <= 29.9){
        classification="Sobrepeso";
    }
    if (imc >= 30){
        classification="Obesidade";
    }
}
console.log(`IMC ${imc} - Classificação: ${classification}`);

rl.close();