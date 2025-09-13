// archivo: src/evaluarSolicitudAvanzada.ts

export type Perfil = 'estudiante' | 'empleado' | 'independiente' | 'retirado';

export interface Solicitud {
  moraActiva: boolean;
  ingresosVerificados: boolean;
  score: number;
  antigüedadMeses: number;
  perfil: Perfil;
  deudaIngreso: number; // DTI
}

export function evaluarSolicitudAvanzada(s: Solicitud): 'Aprobado' | 'No aprobado' {
  // Rechazo inmediato
  if (s.moraActiva || s.score < 600) return 'No aprobado';

  // Rechazo por deuda/ingreso alto
  if (s.deudaIngreso >= 0.6) return 'No aprobado';

  // Reglas base
  const cumpleBase = s.ingresosVerificados && s.score >= 650 && s.antigüedadMeses >= 6;
  if (!cumpleBase) return 'No aprobado';

  // Umbrales por perfil
  switch (s.perfil) {
    case 'estudiante':
      return s.antigüedadMeses >= 6 && s.score >= 650 ? 'Aprobado' : 'No aprobado';
    case 'empleado':
    case 'independiente':
      return s.antigüedadMeses >= 12 && s.score >= 670 ? 'Aprobado' : 'No aprobado';
    case 'retirado':
      return s.score >= 700 ? 'Aprobado' : 'No aprobado';
    default:
      return 'No aprobado';
  }
}
