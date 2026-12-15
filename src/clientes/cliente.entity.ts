export interface Cliente {
  id: string;
  nombre: string;
  apellido: string;
  correo: string | null;
  telefono: string;
  direccion: string | null;
  clinicaId: string;
}
