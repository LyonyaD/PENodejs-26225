// Conexión con Firebase. Exporta "db", la instancia de Firestore que usan los modelos.
import { initializeApp } from 'firebase/app';
// La versión "lite" trabaja con peticiones HTTP simples, sin conexión permanente.
// Es ideal para Vercel, donde el servidor se enciende y apaga en cada uso.
import { getFirestore } from 'firebase/firestore/lite';
import { env } from './env.js';

const firebaseApp = initializeApp(env.firebase);

export const db = getFirestore(firebaseApp);
