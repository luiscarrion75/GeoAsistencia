import { Injectable } from '@nestjs/common';
import * as admin from 'firebase-admin';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { FirebaseService } from '../firebase/firebase.service';
import { User } from './interfaces/user.interface';

@Injectable()
export class UsersService {
  constructor(private readonly firebaseService: FirebaseService) { }

  // Getter dinámico para la colección
  private get collection(): admin.firestore.CollectionReference {
    return this.firebaseService.getFirestore().collection('users');
  }

  /**
   * CREATE
   * Genera idUsuario autoincremental
   * Guarda todos los datos de la interfaz User
   */
  async create(dto: CreateUserDto) {
    //  Obtener el último idUsuario
    const snapshot = await this.collection
      .orderBy('idUsuario', 'desc')
      .limit(1)
      .get();

    const nextId =
      snapshot.empty ? 1 : snapshot.docs[0].data().idUsuario + 1;

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(dto.password, salt);

    const newUser: User = {
      idUsuario: nextId,
      identificadorPublico: `DOC-${String(nextId).padStart(5, '0')}`,
      nombre: dto.nombre,
      apellido: dto.apellido,
      email: dto.email,
      passwordHash: hashedPassword,
      rol: dto.rol,
      idSede: dto.idSede,
      estado: 'activo',
      fechaRegistro: new Date(),
    };

    await this.collection.add(newUser);

    return {
      message: 'Usuario creado correctamente',
      idUsuario: nextId,
      identificadorPublico: newUser.identificadorPublico,
    };
  }

  /**
   * LOGIN
   * Valida credenciales (Email + Password)
   * Retorna datos básicos del usuario
   */
  async login(email: string, password: string) {
    const snapshot = await this.collection
      .where('email', '==', email)
      .limit(1)
      .get();

    if (snapshot.empty) {
      return null;
    }

    const user = snapshot.docs[0].data() as User;

    // Verify password
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return null;
    }

    // Check if active
    if (user.estado !== 'activo') {
      throw new Error('Usuario inactivo');
    }

    return {
      idUsuario: user.idUsuario,
      nombre: user.nombre,
      apellido: user.apellido,
      rol: user.rol,
      idSede: user.idSede,
      token: 'mock-jwt-token-123456', // Return a mock token
    };
  }

  /**
   * READ - LISTADO
   * Cumple LOPDP (Principio de Minimización)
   * NO devuelve nombres, correos ni datos sensibles
   */
  async findAll() {
    const snapshot = await this.collection.get();

    return snapshot.docs.map(doc => {
      const data = doc.data() as User;

      return {
        idUsuario: data.idUsuario,
        identificadorPublico: data.identificadorPublico,
        rol: data.rol,
        idSede: data.idSede,
        estado: data.estado,
      };
    });
  }

  /**
   * READ - DETALLE por idUsuario
   * Identidad OCULTA por defecto
   */
  async findOne(idUsuario: number) {
    const snapshot = await this.collection
      .where('idUsuario', '==', idUsuario)
      .limit(1)
      .get();

    if (snapshot.empty) {
      return { message: 'Usuario no encontrado' };
    }

    const user = snapshot.docs[0].data() as User;

    return {
      idUsuario: user.idUsuario,
      identificadorPublico: user.identificadorPublico,
      nombre: '*****',
      apellido: '*****',
      email: '********',
      rol: user.rol,
      idSede: user.idSede,
      estado: user.estado,
    };
  }

  /**
   * UPDATE por idUsuario
   * Permite modificar datos NO sensibles
   */
  async update(idUsuario: number, dto: UpdateUserDto) {
    const snapshot = await this.collection
      .where('idUsuario', '==', idUsuario)
      .limit(1)
      .get();

    if (snapshot.empty) {
      return { message: 'Usuario no encontrado' };
    }

    await snapshot.docs[0].ref.update({
      ...dto,
    });

    return {
      message: 'Usuario actualizado correctamente',
    };
  }

  /**
   * DELETE LÓGICO por idUsuario
   * No se elimina físicamente (integridad laboral)
   */
  async remove(idUsuario: number) {
    const snapshot = await this.collection
      .where('idUsuario', '==', idUsuario)
      .limit(1)
      .get();

    if (snapshot.empty) {
      return { message: 'Usuario no encontrado' };
    }

    await snapshot.docs[0].ref.update({
      estado: 'inactivo',
    });

    return {
      message: 'Usuario desactivado correctamente',
    };
  }

  async countActiveUsers() {
    const snapshot = await this.collection.get();
    return snapshot.size;
  }
}
