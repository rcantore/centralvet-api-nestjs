export interface HistoriaClinica {
  id: string;
  mascotaId: string;
  clienteId: string;
  fechaCreacion: Date;
  fechaActualizacion: Date;
}

export interface EntradaHistoriaClinica {
  id: string;
  historiaClinicaId: string;
  fecha: Date;
  descripcion: string;
  diagnostico: string;
  tratamiento: string;
  notas: string | null;
}
