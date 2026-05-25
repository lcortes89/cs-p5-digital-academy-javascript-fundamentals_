# CS - Fundamentos de JavaScript

**Fecha de la clase:** 19/05/2026

## Descripción General

Este proyecto cubre los conceptos fundamentales de JavaScript necesarios para comenzar en el desarrollo web. Se abordan temas esenciales como tipos de datos, scope de variables y convenciones de código.

## Debugger

La palabra reservada `debugger` permite pausar la ejecución del código en el navegador para inspeccionar variables y el flujo del programa.

### Cómo usar Debugger

1. Añade `debugger;` en tu código donde quieras hacer una pausa
2. Abre las Developer Tools del navegador (F12 o Ctrl+Shift+I)
3. Recarga la página (F5)
4. La ejecución se pausará en la línea con `debugger`

### Ejemplo

```javascript
let x = 10;
debugger; // La ejecución se pausará aquí
let y = x * 2;
console.log(y);
```

### Ventajas del Debugger

- Inspeccionar el valor de variables en tiempo real
- Navegar paso a paso por el código (Step Over, Step Into, Step Out)
- Ver el stack de llamadas (Call Stack)
- Establecer condiciones para pausas condicionales
- Evaluar expresiones en la consola mientras está pausado

## Convenciones de Nomenclatura

### Nombres en kebab-case

La convención recomendada para nombres de archivos en JavaScript es utilizar **kebab-case** (palabras separadas por guiones).

**Ejemplos:**
- `data-types.js` - Correcto
- `dataTypes.js` - Incorrecto
- `scope.js` - Correcto
- `myFunction.js` - Incorrecto

Esta convención mejora la legibilidad y es la estándar en la industria.

## Tipos de Datos

JavaScript cuenta con varios tipos de datos fundamentales:

### Tipos Primitivos

- **String**: Cadenas de texto (`"texto"`, `'texto'`, `` `texto` ``)
- **Number**: Números (no distingue entre enteros y decimales)
- **Boolean**: Valores lógicos (`true`, `false`)
- **Null**: Valor nulo asignado explícitamente
- **Undefined**: Variable declarada pero sin valor asignado

### Tipos Predefinidos

- **Date**: Objeto para trabajar con fechas

### Estructuras de Datos

- **Arrays**: Colecciones ordenadas de elementos (`['spain', 'france', 'italy']`)
- **Objetos**: Colecciones de pares clave-valor

### Objetos Especiales

- **window**: Objeto global del navegador que contiene propiedades como `innerHeight` e `innerWidth`

## Scope

El scope (alcance) define dónde una variable es accesible en el código.

### Diferencias entre let, var y const

- **var**: Scope global o de función (antiguo, evitar)
- **let**: Scope de bloque (recomendado)
- **const**: Scope de bloque, valor inmutable (recomendado)

### Ejemplo de Scope

Variables declaradas dentro de un bloque `if` con `let` tienen alcance local, mientras que con `var` pueden afectar el scope global. (ver archivo scope.js)

---

**Fecha de la clase:** 22/05/2026

## Operadores

Los operadores permiten realizar operaciones sobre variables y valores.

### Operadores de Comparación

- **==**: Igualdad en valor (sin importar tipo)
- **===**: Igualdad estricta (valor y tipo)
- **!=**: Desigualdad en valor
- **!==**: Desigualdad estricta (valor y tipo)
- **<**: Menor que
- **>**: Mayor que
- **<=**: Menor o igual que
- **>=**: Mayor o igual que

### Operadores Aritméticos

- **+**: Suma (también concatenación de strings)
- **-**: Resta
- **\***: Multiplicación
- **/**: División
- **%**: Módulo (resto)

### Operadores Lógicos

- **&&**: AND (Y lógico)
- **||**: OR (O lógico)
- **!**: NOT (Negación)

### Docs
- [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators)

## Estructuras de Control

Las estructuras de control permiten ejecutar código condicionalmente.

### Condicional if...else

```javascript
if (condición) {
    // Se ejecuta si la condición es verdadera
} else if (otraCondición) {
    // Se ejecuta si la otra condición es verdadera
} else {
    // Se ejecuta si ninguna condición es verdadera
}
```

### Operador Ternario

Alternativa compacta para condiciones simples:

```javascript
let score = (nota >= 5) ? "Aprobado" : "Suspenso";
```

### Switch

Para múltiples casos:

```javascript
switch (valor) {
    case 2:
        console.log('El valor es 2');
        break;
    case 5:
        console.log('El valor es 5');
        break;
    default:
        console.log('Otro valor');
        break;
}
```
### Docs
- [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling#conditional_statements)

---

**Fecha de la clase:** 25/05/2026

## Bucles

Los bucles permiten repetir un bloque de código múltiples veces.

### for

Bucle con contador:

```javascript
for (let index = 0; index < array.length; index++) {
    console.log(array[index]);
}
```

### for...in

Itera sobre las propiedades de un objeto:

```javascript
for (const propiedad in objeto) {
    console.log(propiedad + ': ' + objeto[propiedad]);
}
```

### forEach

Itera sobre elementos de un array con callback:

```javascript
array.forEach((elemento, index) => {
    console.log(elemento + ' en posición ' + index);
});
```

### while

Bucle que se ejecuta mientras la condición sea verdadera:

```javascript
let contador = 0;
while (contador < 10) {
    contador++;
    console.log(contador);
}
```

### do...while

Similar a while, pero se ejecuta al menos una vez:

```javascript
let posicion = 0;
do {
    posicion++;
    console.log(posicion);
} while (posicion < 5);
```

## Eventos en JavaScript

Los eventos permiten que el código responda a las acciones del usuario, como clics, movimientos del ratón, etc.

### Recuperar Elementos del DOM

Para trabajar con eventos, primero necesitamos acceder a elementos del HTML:

```javascript
const dataTypes = document.getElementById('data-types');
// o alternativa:
const dataTypesQuery = document.querySelector('#data-types');

console.log(dataTypes);
dataTypes.textContent = 'Hello Events';
```

### Tipos de Manejo de Eventos

#### 1. HTML Events

Se definen eventos directamente en los atributos HTML:

```html
<button onclick="htmlCall()">Click me</button>
```

```javascript
function htmlCall() {
    console.log('llamando a una función desde el html');
}
```

#### 2. JavaScript Properties

Se asigna la función directamente a la propiedad del evento:

```javascript
const btnTwo = document.getElementById('btn-two');

btnTwo.onclick = () => {
    console.log('Utilizando propiedad onclick');
}
```

#### 3. JavaScript Listeners (Recomendado)

Usa `addEventListener` para un manejo más robusto:

```javascript
const btnThree = document.getElementById('btn-three');

function callWithListener() {
    console.log('Evento detectado');
}

btnThree.addEventListener('click', callWithListener);
```

### Event Object

El navegador proporciona un objeto `event` con información del evento:

```javascript
const btnFour = document.getElementById('btn-four');

btnFour.addEventListener('click', (event) => {
    console.log(event.pageX);  // Posición X en la página
    console.log(window);       // Acceso al objeto global window
});
```

### Tipos de Eventos Comunes

- **click**: Se dispara al hacer clic en un elemento
- **mouseover**: Se dispara cuando el ratón entra en un elemento
- **mouseout**: Se dispara cuando el ratón sale de un elemento

### Ejemplo con Información del Evento

```javascript
const zone = document.getElementById('zone');

zone.addEventListener('mouseover', (e) => {
    console.log(`Eje X: ${e.clientX}. Eje Y: ${e.clientY}`);
});
```

### Recomendaciones

- **Usa `addEventListener`**: Es el método más flexible y permite múltiples listeners en el mismo elemento
- **Acceso a información del evento**: El objeto `event` proporciona datos útiles como posición del ratón, teclas presionadas, etc.
- **Evita inline HTML events**: Aunque funciona, es mejor separar JavaScript del HTML

---

