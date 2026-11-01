#!/usr/bin/env node

import meow from "meow";

const cli = meow(`
    Uso
    $ sakudar [nombre]

    Opciones
    --gritar, -g Devuelve el saludo en mayúscula
    
    Ejemplos 
    $ saludar Carlos
    Hola Carlos!
    
    $ saludar Ana --gritar
    HOLA ANA!!!`, {
    importMeta: import.meta,
    flags: {
        gritar: {
            type: "boolean",
            shortFlag: "g",
            default: false
        }
    }

})
//extraigo el 1 argumento posicional
const nombre = cli.input[0] || "Mundo";
let saludo = `Hola ${nombre}!`;
if (cli.flags.gritar) {
    saludo = saludo.toUpperCase() + "!!";
}
console.log(saludo);

