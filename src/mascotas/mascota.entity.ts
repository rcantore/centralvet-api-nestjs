export interface Mascota {
  id: string;
  nombre: string;
  especie: string;
  raza: string | null;
  /** Fecha sin hora, formato ISO 'YYYY-MM-DD'. */
  fechaNacimiento: string | null;
  clienteId: string;
}
