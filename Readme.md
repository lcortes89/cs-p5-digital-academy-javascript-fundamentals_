# CS-P5 Digital Academy — JavaScript Fundamentals

Repositorio de ejercicios prácticos de JavaScript del módulo Digital Academy.

## Kata DNI — Calculadora de la letra del DNI

### Descripción

Programa que calcula la letra correspondiente al DNI (Documento Nacional de Identidad) español.

**Algoritmo:**
1. El número debe estar entre 0 y 99999999.
2. Se calcula `numero % 23`.
3. El resto (0-22) se mapea a una letra de la tabla `T R W A G M Y F P D X B N J Z S Q V H L C K E`.
4. Si el dato no es numérico o está fuera de rango, se muestra "El dato introducido es incorrecto".
5. El proceso se repite hasta que el usuario pulsa "Cancelar" en el cuadro de diálogo.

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

- **Repositorio:** https://github.com/<tu-usuario>/cs-p5-digital-academy-javascript-fundamentals
- **GitHub Pages:** https://<tu-usuario>.github.io/cs-p5-digital-academy-javascript-fundamentals/

## Autores

- Luisa Cortes