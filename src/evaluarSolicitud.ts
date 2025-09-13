// archivo: src/evaluarSolicitud.ts

export type Perfil = 'estudiante' | 'empleado' | 'retirado';

export interface Solicitud {
  moraActiva: boolean;
  ingresosVerificados: boolean;
  edad: number;
  score: number;
  perfil: Perfil;
}

export function evaluarSolicitud(s: Solicitud): 'Aprobado' | 'No aprobado' {
  // Rechazo inmediato
  if (s.moraActiva) return 'No aprobado';

  // Reglas base
  const cumpleBase =
    (s.ingresosVerificados && s.edad >= 35) ||
    (s.ingresosVerificados && s.edad < 35 && s.score >= 650);

  if (!cumpleBase) return 'No aprobado';

  // Umbrales por perfil
  switch (s.perfil) {
    case 'estudiante':
      return s.score >= 600 ? 'Aprobado' : 'No aprobado';
    case 'empleado':
      return s.score >= 620 && s.edad >= 25 ? 'Aprobado' : 'No aprobado';
    case 'retirado':
      return s.score >= 620 && s.edad >= 60 ? 'Aprobado' : 'No aprobado';
    default:
      return 'No aprobado';
  }
}
