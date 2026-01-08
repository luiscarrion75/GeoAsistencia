import { Injectable } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { UsersService } from '../users/users.service';
import * as admin from 'firebase-admin';

export interface AttendanceRecord {
    id: string;
    idUsuario: number;
    tipo: 'entrada' | 'salida';
    fecha: Date;
    latitud: number;
    longitud: number;
    esManual: boolean;
}

@Injectable()
export class AttendanceService {
    constructor(
        private readonly firebaseService: FirebaseService,
        private readonly usersService: UsersService
    ) { }

    private get collection(): admin.firestore.CollectionReference {
        return this.firebaseService.getFirestore().collection('attendance');
    }

    async create(data: { idUsuario: number; tipo: 'entrada' | 'salida'; latitud: number; longitud: number }) {
        // Validate if user exists (Optional but good)

        const record: AttendanceRecord = {
            id: '', // Will be set by firestore
            idUsuario: data.idUsuario,
            tipo: data.tipo,
            fecha: new Date(),
            latitud: data.latitud,
            longitud: data.longitud,
            esManual: false
        };

        const docRef = await this.collection.add(record);

        // Update id in document (optional, useful for client)
        // await docRef.update({ id: docRef.id });

        return {
            id: docRef.id,
            message: 'Registro guardado exitosamente',
            fecha: record.fecha
        };
    }

    async findAll(idUsuario: number) {
        try {
            const snapshot = await this.collection
                .where('idUsuario', '==', idUsuario)
                .orderBy('fecha', 'desc')
                .get();

            return snapshot.docs.map(doc => {
                const data = doc.data();
                // Safe date conversion
                let fechaIso: string | null = null;
                if (data.fecha && typeof (data.fecha as any).toDate === 'function') {
                    fechaIso = (data.fecha as admin.firestore.Timestamp).toDate().toISOString();
                } else if (data.fecha) {
                    // Fallback if it's already a string or date
                    fechaIso = new Date(data.fecha).toISOString();
                }

                return {
                    id: doc.id,
                    ...data,
                    fecha: fechaIso
                };
            });
        } catch (error) {
            console.error('Error fetching attendance history:', error);
            return []; // Return empty list instead of crashing
        }
    }

    async getTodayStatus(idUsuario: number) {
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);

        const snapshot = await this.collection
            .where('idUsuario', '==', idUsuario)
            .where('fecha', '>=', startOfDay)
            .where('fecha', '<=', endOfDay)
            .orderBy('fecha', 'desc') // Last record determines status
            .get();

        if (snapshot.empty) {
            return { status: 'none', lastRecord: null };
        }

        const lastDoc = snapshot.docs[0].data();
        return {
            status: lastDoc.tipo === 'entrada' ? 'working' : 'finished',
            lastRecord: {
                ...lastDoc,
                fecha: (lastDoc.fecha as admin.firestore.Timestamp).toDate().toISOString()
            }
        };
    }

    async getDashboardStats() {
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);

        // 1. Total Active Users
        let totalUsers = 0;
        try {
            totalUsers = await this.usersService.countActiveUsers();
        } catch (error) {
            console.error('Error counting users:', error);
        }

        let markedCount = 0;
        let lateCount = 0;

        try {
            // 2. Users who marked 'entrada' today
            const snapshot = await this.collection
                .where('fecha', '>=', startOfDay)
                .where('fecha', '<=', endOfDay)
                .where('tipo', '==', 'entrada')
                .get();

            // Count unique users
            const uniqueUsers = new Set();
            snapshot.docs.forEach(doc => {
                const data = doc.data();
                if (data.idUsuario) {
                    uniqueUsers.add(data.idUsuario);
                }
            });
            markedCount = uniqueUsers.size;

            // 3. Late arrivals (Mock logic: after 9:00 AM)
            snapshot.docs.forEach(doc => {
                const data = doc.data();
                // Safety check: ensure fecha exists and is a Timestamp
                if (data.fecha && typeof (data.fecha as any).toDate === 'function') {
                    const date = (data.fecha as admin.firestore.Timestamp).toDate();
                    if (date.getHours() >= 9) {
                        lateCount++;
                    }
                }
            });

        } catch (error) {
            console.error('Error fetching attendance stats (likely missing index):', error);
            // We continue with 0 for attendance stats
        }

        return {
            totalUsers,
            markedCount,
            percentage: totalUsers > 0 ? Math.round((markedCount / totalUsers) * 100) : 0,
            lateCount,
            // Mocking these for now as they require more complex tracking/tables
            exceptions: 0,
            outsideZone: 0
        };
    }

    async getTodayStatusAll() {
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);

        try {
            const snapshot = await this.collection
                .where('fecha', '>=', startOfDay)
                .where('fecha', '<=', endOfDay)
                .orderBy('fecha', 'asc')
                .get();

            const userStatusMap: Record<number, { status: string; lastTime: string }> = {};

            snapshot.docs.forEach(doc => {
                const data = doc.data();
                const id = data.idUsuario;

                // Safety check for date
                if (!data.fecha || typeof (data.fecha as any).toDate !== 'function') {
                    return;
                }

                const time = (data.fecha as admin.firestore.Timestamp).toDate();

                // Simple logic: If last record is entrada -> working. If salida -> finished.
                // Since we ordered by asc, we just iterate.
                if (data.tipo === 'entrada') {
                    userStatusMap[id] = {
                        status: 'working',
                        lastTime: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
                    };
                } else {
                    userStatusMap[id] = {
                        status: 'finished',
                        lastTime: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
                    };
                }
            });

            return userStatusMap;
        } catch (error) {
            console.error('Error fetching today status all:', error);
            return {};
        }
    }
}
