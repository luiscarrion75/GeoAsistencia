import { Injectable, OnModuleInit } from '@nestjs/common';
import * as admin from 'firebase-admin';
import * as path from 'path';

@Injectable()
export class FirebaseService implements OnModuleInit {
  private firestore: admin.firestore.Firestore;

  onModuleInit() {
    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.cert(
          path.resolve('firebase-service-account.json'),
        ),
      });
    }

    this.firestore = admin.firestore();
    console.log('Firebase Firestore conectado');
  }

  getFirestore() {
    return this.firestore;
  }
}
