export class UpdateUserDto {
  nombre?: string;
  apellido?: string;
  email?: string;
  rol?: 'admin' | 'employee';
  idSede?: number;
  estado?: 'activo' | 'inactivo';
}
