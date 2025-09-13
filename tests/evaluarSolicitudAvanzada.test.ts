// archivo: tests/evaluarSolicitudAvanzada.test.ts

import { evaluarSolicitudAvanzada, Solicitud } from '../src/evaluarSolicitudAvanzada';

describe('evaluarSolicitudAvanzada', () => {
  test('rechazo inmediato por mora activa', () => {
    const s: Solicitud = {
      moraActiva: true,
      ingresosVerificados: true,
      score: 700,
      antigüedadMeses: 12,
      perfil: 'empleado',
      deudaIngreso: 0.3,
    };
    expect(evaluarSolicitudAvanzada(s)).toBe('No aprobado');
  });

  test('rechazo inmediato por score bajo', () => {
    const s: Solicitud = {
      moraActiva: false,
      ingresosVerificados: true,
      score: 580,
      antigüedadMeses: 12,
      perfil: 'empleado',
      deudaIngreso: 0.3,
    };
    expect(evaluarSolicitudAvanzada(s)).toBe('No aprobado');
  });

  test('rechazo por deudaIngreso alta', () => {
    const s: Solicitud = {
      moraActiva: false,
      ingresosVerificados: true,
      score: 700,
      antigüedadMeses: 12,
      perfil: 'empleado',
      deudaIngreso: 0.65,
    };
    expect(evaluarSolicitudAvanzada(s)).toBe('No aprobado');
  });

  test('rechazo por no cumplir reglas base', () => {
    const s: Solicitud = {
      moraActiva: false,
      ingresosVerificados: false,
      score: 700,
      antigüedadMeses: 12,
      perfil: 'empleado',
      deudaIngreso: 0.3,
    };
    expect(evaluarSolicitudAvanzada(s)).toBe('No aprobado');
  });

  test('aprobado como estudiante', () => {
    const s: Solicitud = {
      moraActiva: false,
      ingresosVerificados: true,
      score: 660,
      antigüedadMeses: 6,
      perfil: 'estudiante',
      deudaIngreso: 0.3,
    };
    expect(evaluarSolicitudAvanzada(s)).toBe('Aprobado');
  });

  test('aprobado como empleado', () => {
    const s: Solicitud = {
      moraActiva: false,
      ingresosVerificados: true,
      score: 680,
      antigüedadMeses: 12,
      perfil: 'empleado',
      deudaIngreso: 0.3,
    };
    expect(evaluarSolicitudAvanzada(s)).toBe('Aprobado');
  });

  test('aprobado como retirado', () => {
    const s: Solicitud = {
      moraActiva: false,
      ingresosVerificados: true,
      score: 720,
      antigüedadMeses: 6,
      perfil: 'retirado',
      deudaIngreso: 0.3,
    };
    expect(evaluarSolicitudAvanzada(s)).toBe('Aprobado');
  });
});
