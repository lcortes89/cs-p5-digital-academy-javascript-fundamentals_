/**
 * @jest-environment jsdom
 */

const { calcularLetraDNI, MENSAJE_ERROR } = require('./dni');
const { iniciarCiclo, iniciarApp } = require('./app');

describe('Scenario: DNI válido', () => {
  test('devuelve la letra correcta para un DNI típico', () => {
    expect(calcularLetraDNI(12345678)).toBe('Z');
  });
  test('límite inferior (0)', () => {
    expect(calcularLetraDNI(0)).toBe('T');
  });
  test('límite superior (99999999)', () => {
    expect(calcularLetraDNI(99999999)).toBe('R');
  });
  test('acepta cadena de dígitos', () => {
    expect(calcularLetraDNI('12345678')).toBe('Z');
  });
});

describe('Scenario: Número fuera de rango', () => {
  test('menor que 0', () => {
    expect(() => calcularLetraDNI(-1)).toThrow(MENSAJE_ERROR);
  });
  test('mayor que 99999999', () => {
    expect(() => calcularLetraDNI(100000000)).toThrow(MENSAJE_ERROR);
  });
});

describe('Scenario: Dato no numérico', () => {
  test('cadena no numérica', () => {
    expect(() => calcularLetraDNI('abc')).toThrow(MENSAJE_ERROR);
  });
  test('NaN', () => {
    expect(() => calcularLetraDNI(NaN)).toThrow(MENSAJE_ERROR);
  });
  test('undefined', () => {
    expect(() => calcularLetraDNI(undefined)).toThrow(MENSAJE_ERROR);
  });
});

describe('Scenario: Iniciar el sistema', () => {
  test('el botón desaparece y se solicita el número', () => {
    document.body.innerHTML = '<button id="btn-iniciar">Iniciar</button><div id="resultado"></div>';
    const boton = document.getElementById('btn-iniciar');
    const contenedor = document.getElementById('resultado');
    const promptFn = jest.fn(() => null);
    const alertFn = jest.fn();

    iniciarApp(boton, contenedor, promptFn, alertFn);

    expect(boton.style.display).toBe('none');
    expect(promptFn).toHaveBeenCalledTimes(1);
  });
});

describe('Scenario: Repetición del proceso', () => {
  test('sigue preguntando tras cada cálculo, hasta cancelar', () => {
    const entradas = ['12345678', '0', null];
    const promptFn = jest.fn(() => entradas.shift());
    const alertFn = jest.fn();

    iniciarCiclo(promptFn, alertFn);

    expect(promptFn).toHaveBeenCalledTimes(3);
    expect(alertFn).toHaveBeenCalledTimes(2);
  });
});

describe('Scenario: Cancelación del proceso', () => {
  test('finaliza al pulsar cancelar', () => {
    const promptFn = jest.fn(() => null);
    const alertFn = jest.fn();

    iniciarCiclo(promptFn, alertFn);

    expect(promptFn).toHaveBeenCalledTimes(1);
    expect(alertFn).not.toHaveBeenCalled();
  });
});