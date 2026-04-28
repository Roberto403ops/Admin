export type EstadoAlumno =
  | 'pendiente'
  | 'en_revision'
  | 'aceptado'
  | 'rechazado'
  | 'activo'
  | 'finalizado';

export type TipoServicio = 'servicio_social' | 'practicas_profesionales';

export type EstadoDocumento = 'pendiente' | 'subido' | 'validado' | 'rechazado';

export type TipoNotificacion = 'alerta' | 'comentario' | 'info';

export interface Documento {
  id: string;
  nombre: string;
  tipo: string;
  estado: EstadoDocumento;
  fechaSubida?: string;
  url?: string;
}

export interface Convenio {
  id: string;
  nombre: string;
  iniciales: string;
  tipoInstitucion: string;
  ubicacion: string;
  vigencia: string;
  estado: 'activo' | 'vencido' | 'renovacion';
  responsable: string;
  contacto: string;
  statsServicioSocial: number;
  statsResidencia: number;
  statsPracticas: number;
}

export interface Alumno {
  id: string;
  nombre: string;
  apellidos: string;
  matricula: string;
  carrera: string;
  escuela: string;
  semestre: number;
  email: string;
  telefono: string;
  tipoServicio: TipoServicio;
  estado: EstadoAlumno;
  convenioId?: string;
  dependencia?: string;
  area?: string;
  horasRequeridas: number;
  horasCompletadas: number;
  fechaInicio?: string;
  fechaFin?: string;
  documentos: Documento[];
  periodo: string;
}

export interface Notificacion {
  id: string;
  tipo: TipoNotificacion;
  titulo: string;
  mensaje: string;
  fecha: string;
  leida: boolean;
  alumnoId?: string;
  alumnoNombre?: string;
}

export interface ReporteEstadistica {
  label: string;
  valor: number;
  color?: string;
}

export interface Observacion {
  id: string;
  alumnoId: string;
  texto: string;
  autor: string;
  fecha: string;
}

export type AreaVacante = 'ti' | 'datos' | 'comunicacion' | 'legal' | 'admin';
export type ModalidadVacante = 'presencial' | 'remoto' | 'hibrido';

export interface Vacante {
  id: string;
  titulo: string;
  dependencia: string;
  subdireccion: string;
  area: AreaVacante;
  tipoServicio: TipoServicio;
  modalidad: ModalidadVacante;
  duracion: string;
  horario: string;
  ubicacion: string;
  numVacantes: number;
  descripcion: string;
  actividades: string[];
  requisitos: string[];
  beneficios: string[];
  contacto: string;
}
