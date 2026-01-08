export class UpdateSedeDto {
  nombreSede?: string;
  latitud?: number;
  longitud?: number;
  radioMetros?: number;
  estado?: 'activa' | 'inactiva';
}
