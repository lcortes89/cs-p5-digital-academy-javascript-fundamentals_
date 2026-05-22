// Asignación
let name = 'pepito';

// Comparaciíon
let x = 1;
let y = "1";

// == - solo compara valor
// === - compara valor + tipo

/* 
- **==**: Igualdad en valor (sin importar tipo)
- **===**: Igualdad estricta (valor y tipo)
- **!=**: Desigualdad en valor
- **!==**: Desigualdad estricta (valor y tipo)
- **<**: Menor que
- **>**: Mayor que
- **<=**: Menor o igual que
- **>=**: Mayor o igual que
*/

if (x === y) {
    console.log(':-)');
} else {
    console.log(':-(');
}

// Arithmetic

/* 
- +: Suma (también concatenación de strings)
- -: Resta
- *: Multiplicación
- /: División
- %: Módulo (resto)
*/

let firstNumber = 1;
let secondNumber = '2';

let result = firstNumber + secondNumber; // concatenación porque se trabaja con un string
console.log(result);

// Logical -> && (AND) , || (OR), !== (NOT)
let z = 3;
let o = 2;
let omega = '5';
let alfa = 5;

if (z < o && omega !== alfa) {
    console.log('Operador logico AND')
}

// Buenas práticas
let isTrue = x < o && omega !== alfa;

// eliminar complejidad de lectura y comprensión usando variable
if (isTrue) {
    // ....
}

// Usando metodo (function)
if (isEnabled()) {
    console.log('Operador logico AND')
}

function isEnabled() {
    return true;
}

// Operador ternario
let ten = 10;
let twenty = 20;
const is = true;

(is) ? console.log(ten) : console.log(twenty);

if (is) {
    console.log(ten)
} else {
    console.log(twenty)
}
