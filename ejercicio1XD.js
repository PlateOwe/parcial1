const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Ingresa un número: ', (input) => {
    let numero = parseFloat(input);
    let cuadrado = Math.pow(numero, 2);
    let raizCuadrada = Math.sqrt(numero);

    console.log(`El cuadrado de ${numero} es ${cuadrado}.`);
    console.log(`La raíz cuadrada de ${numero} es ${raizCuadrada}.`);
    rl.close();
});