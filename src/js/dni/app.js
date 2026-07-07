(function (global) {
  'use strict';

  var DNI = (typeof module !== 'undefined' && module.exports)
    ? require('./dni')
    : global.DNI;

  function iniciarCiclo(promptFn, alertFn) {
    promptFn = promptFn || global.prompt;
    alertFn = alertFn || global.alert;

    var seguir = true;
    while (seguir) {
      var entrada = promptFn('Introduce tu número de DNI (pulsa Cancelar para salir):');

      if (entrada === null) {
        seguir = false;
        break;
      }

      try {
        var letra = DNI.calcularLetraDNI(entrada);
        alertFn('La letra de tu DNI es: ' + letra);
      } catch (error) {
        alertFn(error.message);
      }
    }
  }

  function iniciarApp(botonEl, contenedorEl, promptFn, alertFn) {
    if (botonEl) botonEl.style.display = 'none';
    if (contenedorEl) contenedorEl.textContent = 'Introduce tu número de DNI en el cuadro de diálogo...';
    iniciarCiclo(promptFn, alertFn);
  }

  function initListeners() {
    if (typeof document === 'undefined') return;
    document.addEventListener('DOMContentLoaded', function () {
      var boton = document.getElementById('btn-iniciar');
      var contenedor = document.getElementById('resultado');
      if (boton) {
        boton.addEventListener('click', function () {
          iniciarApp(boton, contenedor);
        });
      }
    });
  }

  initListeners();

  var api = { iniciarCiclo: iniciarCiclo, iniciarApp: iniciarApp };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    global.App = api;
  }
})(typeof window !== 'undefined' ? window : global);