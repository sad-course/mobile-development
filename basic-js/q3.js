let stringValue = "42.7";
let stringValue1 = "10abc";

let parsedValue = Number(stringValue);
let parsedValue1 = parseInt(stringValue1);
let parsedNumberValue1 = Number(stringValue1);

console.log(`"${stringValue}" + 8 = ${(parsedValue+8).toFixed(1)} (tipo: ${typeof(parsedValue)})`)
console.log(`ParseInt(${stringValue1}) = ${parsedValue1} (tipo: ${typeof(parsedValue1)})`)
console.log(`Number(${stringValue1}) = ${parsedNumberValue1} (tipo: ${typeof(parsedNumberValue1)})`)
