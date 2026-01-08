export interface Sede {
  idSede: number;
  nombreSede: string;
  latitud: number;
  longitud: number;
  radioMetros: number;
  estado: 'activa' | 'inactiva';
  fechaRegistro: Date;
}
