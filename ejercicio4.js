const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Ingresa el número de la habitación: ', (input) => {
    let habitacion = parseInt(input);
    let piso = Math.ceil(habitacion / 10);
    console.log(`La habitación ${habitacion} está en el piso ${piso}.`);
    rl.close();
});