(function (global) {
  'use strict';

  var LETRAS = 'TRWAGMYFPDXBNJZSQVHLCKE';
  var MIN_DNI = 0;
  var MAX_DNI = 99999999;
  var MENSAJE_ERROR = 'El dato introducido es incorrecto';

  function esNumeroValido(valor) {
    if (typeof valor === 'number') {
      return Number.isFinite(valor) && Number.isInteger(valor);
    }
    if (typeof valor === 'string') {
      return /^\d+$/.test(valor.trim());
    }
    return false;
  }

  function calcularLetraDNI(numero) {
    if (!esNumeroValido(numero)) {
      throw new Error(MENSAJE_ERROR);
    }

    var num = typeof numero === 'string' ? parseInt(numero.trim(), 10) : numero;

    if (num < MIN_DNI || num > MAX_DNI) {
      throw new Error(MENSAJE_ERROR);
    }

    return LETRAS.charAt(num % 23);
  }

  var api = {
    LETRAS: LETRAS,
    MIN_DNI: MIN_DNI,
    MAX_DNI: MAX_DNI,
    MENSAJE_ERROR: MENSAJE_ERROR,
    esNumeroValido: esNumeroValido,
    calcularLetraDNI: calcularLetraDNI
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    global.DNI = api;
  }
})(typeof window !== 'undefined' ? window : global);