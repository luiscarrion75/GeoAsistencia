import { Injectable } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { CreateSedeDto } from './dto/create-sede.dto';
import { UpdateSedeDto } from './dto/update-sede.dto';
import { FirebaseService } from '../firebase/firebase.service';
import { Sede } from './interfaces/sede.interface';

@Injectable()
export class SedesService {
  constructor(private readonly firebaseService: FirebaseService) {}

  // Getter dinámico para la colección
  private get collection(): admin.firestore.CollectionReference {
    return this.firebaseService.getFirestore().collection('sedes');
  }

  /**
   * CREATE
   * Crea una sede con idSede autoincremental
   */
  async create(dto: CreateSedeDto) {
    // Obtener el último idSede
    const snapshot = await this.collection
      .orderBy('idSede', 'desc')
      .limit(1)
      .get();

    const nextIdSede =
      snapshot.empty ? 1 : snapshot.docs[0].data().idSede + 1;

    const newSede: Sede = {
      idSede: nextIdSede,
      nombreSede: dto.nombreSede,
      latitud: dto.latitud,
      longitud: dto.longitud,
      radioMetros: dto.radioMetros,
      estado: 'activa',
      fechaRegistro: new Date(),
    };

    await this.collection.add(newSede);

    return {
      message: 'Sede creada correctamente',
      idSede: nextIdSede,
    };
  }

  /**
   * READ - LISTADO
   */
  async findAll() {
    const db = this.firebaseService.getFirestore();

    const snapshot = await db.collection('sedes').get();

    return snapshot.docs.map(doc => {
      const data = doc.data() as Sede;

      return {
        idSede: data.idSede,
        nombreSede: data.nombreSede,
        latitud: data.latitud,
        longitud: data.longitud,
        radioMetros: data.radioMetros,
        estado: data.estado,
        fechaRegistro: data.fechaRegistro,
      };
    });
  }

  /**
   * READ - DETALLE por idSede
   */
  async findOne(idSede: number) {
    const snapshot = await this.collection
      .where('idSede', '==', idSede)
      .limit(1)
      .get();

    if (snapshot.empty) {
      return { message: 'Sede no encontrada' };
    }

    const data = snapshot.docs[0].data() as Sede;

    return {
      idSede: data.idSede,
      nombreSede: data.nombreSede,
      latitud: data.latitud,
      longitud: data.longitud,
      radioMetros: data.radioMetros,
      estado: data.estado,
      fechaRegistro: data.fechaRegistro,
    };
  }

  /**
   * UPDATE por idSede
   */
  async update(idSede: number, dto: UpdateSedeDto) {
    const snapshot = await this.collection
      .where('idSede', '==', idSede)
      .limit(1)
      .get();

    if (snapshot.empty) {
      return { message: 'Sede no encontrada' };
    }

    await snapshot.docs[0].ref.update({
      ...dto,
    });

    return {
      message: 'Sede actualizada correctamente',
    };
  }

  /**
   * DELETE LÓGICO por idSede
   */
  async remove(idSede: number) {
    const snapshot = await this.collection
      .where('idSede', '==', idSede)
      .limit(1)
      .get();

    if (snapshot.empty) {
      return { message: 'Sede no encontrada' };
    }

    await snapshot.docs[0].ref.update({
      estado: 'inactiva',
    });

    return {
      message: 'Sede desactivada correctamente',
    };
  }
}
