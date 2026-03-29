import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const rl = readline.createInterface({ input, output });

let price = await rl.question('Informe o valor da compra: ');
let discount=0, finalPrice=0;
price=parseFloat(price).toFixed(2);

if (price >= 100.01 && price <= 300){
    discount=10;
}
if (price > 300){
    discount=20;
}

let discountPrice=(discount/100 * price).toFixed(2);
finalPrice = (price - (discountPrice)).toFixed(2);

console.log(`Original: R$${price} | Desconto: ${discount}% (R$${discountPrice}) | Final: R$${finalPrice}`)
rl.close();