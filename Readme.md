# JavaScript Fundamentals
## Kata DNI — Calculadora de la letra del DNI

Repositorio de ejercicios prácticos de JavaScript del módulo Digital Academy.

### Descripción

El algoritmo del DNI consiste en verificar que el número introducido sea válido (entre 0 y 99.999.999 
y numérico), se debe calcular el resto al dividirlo entre 23, y usar ese valor para seleccionar la letra 
correspondiente de la secuencia T, R, W, A, G, M, Y, F, P, D, X, B, N, J, Z, S, Q, V, H, L, C, K, E; si 
el dato no es numérico se muestra el mensaje "el dato introducido es incorrecto" y se vuelve a pedir otro 
número, repitiendo todo el proceso hasta que el usuario pulse cancelar.

**Algoritmo:**
1. Crear una interfaz index.html.
2. Conectar formulario a la interfaz, habrá un campo donde se recibirá el número digitado.
3. Indicar al usuario que debe digtar el número.
4. Recibir el número digitado y guardarlo.
6. Identificar si el número digitado por el usuario no es numerico o fuera de rango si se cumple una de estas
   dos opciones me mostrará "El dato introducido es incorrecto", y se cancela la operación.
8. Guardar el número si está entre 0 y 99999999.
9. Realizar calculo matemático dividir numero entre 23.
10. Tomar el resultado del calculo matemático y guardarlo en una variable.
11. Crear lógica para que con el resultado se seleccione la letra conforme la secuencia.
12. Almacenar la letra seleccionada.
13. Mostrar mensaje en pantalla al usuario indicando la letra correspondiente.

### Estructura
CS-P5-DIGITAL-ACADEMY-JAV.../
├── node_modules/
├── src/
│   ├── data/
│   │   ├── ducks.json
│   │   └── todos.json
│   └── js/
│       ├── async/
│       │   ├── app.js
│       │   └── index.html
│       ├── dni/
│       │   ├── app.js
│       │   ├── dni.js
│       │   └── dni.test.js
│       ├── control-structure.js
│       ├── data.js
│       ├── datatypes.js
│       ├── events.js
│       ├── loops.js
│       ├── operators.js
│       └── scope.js
├── .gitignore
├── index.html
├── main.js
├── package-lock.json
├── package.json
├── Readme.md
└── Readme_.md

### Escenarios cubiertos (Gherkin)

- Iniciar el sistema
- DNI válido
- Número fuera de rango
- Dato no numérico
- Repetición del proceso
- Cancelación del proceso

### Instalación

```bash
npm install
```

### Tests

```bash
npm test
```

12 tests cubren los 6 escenarios anteriores.

### Uso local

Abrí `index.html` con Live Server (o doble clic) y hacé clic en "Iniciar".

## Despliegue

La aplicación se despliega automáticamente a GitHub Pages mediante GitHub Actions con cada push a `main`.

- **Repositorio:** [https://github.com/<tu-usuario>/cs-p5-digital-academy-javascript-fundamentals](https://github.com/lcortes89/Calculator-with-Currency-Converter-and-The-Weather)
- **GitHub Pages:** [https://<tu-usuario>.github.io/cs-p5-digital-academy-javascript-fundamentals/](https://lcortes89.github.io/cs-p5-digital-academy-javascript-fundamentals_/)

## Autores

- Luisa Cortes
