// Acceso a datos: es la única capa que habla con Firestore.
// Si mañana cambia la base de datos, solo hay que modificar este archivo.
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  updateDoc,
  where,
} from 'firebase/firestore/lite';
import { db } from '../config/firebase.js';

const productsRef = collection(db, 'products'); // Referencia a la colección
const productRef = (id) => doc(productsRef, id); // Referencia a un documento

// Firestore guarda el id aparte de los datos: acá los unimos en un solo objeto
const toProduct = (snapshot) => ({ id: snapshot.id, ...snapshot.data() });

export const getAll = async () => {
  const { docs } = await getDocs(productsRef);
  return docs.map(toProduct);
};

export const getByCategory = async (category) => {
  const { docs } = await getDocs(
    query(productsRef, where('categoria', '==', category))
  );
  return docs.map(toProduct);
};

// Devuelve null si el documento no existe
export const getById = async (id) => {
  const snapshot = await getDoc(productRef(id));
  return snapshot.exists() ? toProduct(snapshot) : null;
};

// addDoc genera el id automáticamente
export const create = async (product) => {
  const { id } = await addDoc(productsRef, product);
  return { id, ...product };
};

export const update = async (id, product) => {
  await updateDoc(productRef(id), product);
  return { id, ...product };
};

export const remove = (id) => deleteDoc(productRef(id));
