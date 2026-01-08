export class CreateUserDto {
  nombre: string;
  apellido: string;
  email: string;
  password: string;
  rol: 'admin' | 'employee';
  idSede: number;
}
