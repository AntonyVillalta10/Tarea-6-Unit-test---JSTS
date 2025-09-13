// archivo: tests/evaluarSolicitud.test.ts

import { evaluarSolicitud, Solicitud } from '../src/evaluarSolicitud';

describe('evaluarSolicitud', () => {
  test('rechazo inmediato por mora activa', () => {
    const solicitud: Solicitud = {
      moraActiva: true,
      ingresosVerificados: true,
      edad: 40,
      score: 700,
      perfil: 'empleado',
    };
    expect(evaluarSolicitud(solicitud)).toBe('No aprobado');
  });

  test('rechazo por no cumplir reglas base', () => {
    const solicitud: Solicitud = {
      moraActiva: false,
      ingresosVerificados: false,
      edad: 40,
      score: 700,
      perfil: 'empleado',
    };
    expect(evaluarSolicitud(solicitud)).toBe('No aprobado');
  });

  test('aprobado como estudiante con score suficiente', () => {
    const solicitud: Solicitud = {
      moraActiva: false,
      ingresosVerificados: true,
      edad: 20,
      score: 660,
      perfil: 'estudiante',
    };
    expect(evaluarSolicitud(solicitud)).toBe('Aprobado');
  });

  test('rechazo como estudiante por score bajo', () => {
    const solicitud: Solicitud = {
      moraActiva: false,
      ingresosVerificados: true,
      edad: 20,
      score: 580,
      perfil: 'estudiante',
    };
    expect(evaluarSolicitud(solicitud)).toBe('No aprobado');
  });

  test('aprobado como empleado con edad y score suficientes', () => {
    const solicitud: Solicitud = {
      moraActiva: false,
      ingresosVerificados: true,
      edad: 30,
      score: 650,
      perfil: 'empleado',
    };
    expect(evaluarSolicitud(solicitud)).toBe('Aprobado');
  });

  test('rechazo como empleado por edad insuficiente', () => {
    const solicitud: Solicitud = {
      moraActiva: false,
      ingresosVerificados: true,
      edad: 22,
      score: 650,
      perfil: 'empleado',
    };
    expect(evaluarSolicitud(solicitud)).toBe('No aprobado');
  });

  test('aprobado como retirado con edad y score suficientes', () => {
    const solicitud: Solicitud = {
      moraActiva: false,
      ingresosVerificados: true,
      edad: 65,
      score: 700,
      perfil: 'retirado',
    };
    expect(evaluarSolicitud(solicitud)).toBe('Aprobado');
  });

  test('rechazo como retirado por edad insuficiente', () => {
    const solicitud: Solicitud = {
      moraActiva: false,
      ingresosVerificados: true,
      edad: 55,
      score: 700,
      perfil: 'retirado',
    };
    expect(evaluarSolicitud(solicitud)).toBe('No aprobado');
  });
});
