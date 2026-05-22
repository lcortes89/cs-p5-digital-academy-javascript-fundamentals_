let firstNumb = 12;
let secondNumb = 3;

if (firstNumb > secondNumb) {
    console.log(`El primer número es mayor que el segundo número: ${firstNumb}`)
}

/* if (firstNumb < secondNumb) {
    console.log(`El segundo número es mayor que el primero número: ${firstNumb}`)
} else if (firstNumb < secondNumb) {
    console.log(`El primer número es mayor que el segundo número: ${firstNumb}`)
} else {
    console.log(':-(');
} */

let firstNumbGreaterThan = firstNumb < secondNumb

if (firstNumbGreaterThan) {
    console.log(`El segundo número es mayor que el primero número: ${firstNumb}`)
}

if (firstNumb < secondNumb) {
    console.log(`El primer número es mayor que el segundo número: ${firstNumb}`)
}

console.log(':-(');

let nota = 7;
// Operador ternario: (condición ? verdadero : falso)
let score = (nota >= 5) ? "Aprobado" : "Suspenso";
console.log(score)

// Switch
switch (7) {
    case 2:
        console.log('El valor es 2')
        break;

    case 5:
        console.log('El valor es 5')
        break;

    case 6:
        console.log('El valor es 6')
        break;

    default:
        console.log('foo')
        break;
}