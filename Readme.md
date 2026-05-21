# CS - Fundamentos de JavaScript

**Fecha de la clase:** ---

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
