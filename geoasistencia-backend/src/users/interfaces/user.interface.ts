export interface User {
  idUsuario: number;
  identificadorPublico: string;
  nombre: string;
  apellido: string;
  email: string;
  passwordHash: string;
  rol: 'admin' | 'employee';
  idSede: number;
  estado: 'activo' | 'inactivo';
  fechaRegistro: Date;
}
