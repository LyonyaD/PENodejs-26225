// Importa los productos de Fake Store API en Firestore. Uso: npm run seed
// Si la colección ya tiene productos no agrega nada, así no se duplican.
import {
  addProduct,
  listProducts,
} from '../src/services/products.service.js';

const API_URL = 'https://fakestoreapi.com/products';

// Trae los productos de la API y los adapta a nuestros campos
const fetchProducts = async () => {
  const response = await fetch(API_URL);
  // fetch no lanza error con un 404 o 500: hay que revisarlo a mano
  if (!response.ok) {
    throw new Error(`Fake Store API respondió con estado ${response.status}`);
  }

  const data = await response.json();
  return data.map((item) => ({
    nombre: item.title.trim(),
    categoria: item.category,
    precio: item.price,
    stock: item.rating.count, // La API no tiene stock: usamos este número
    descripcion: item.description,
    imagen: item.image,
  }));
};

const existing = await listProducts();

if (existing.length > 0) {
  console.log('La colección ya tiene productos: no se agregó nada.');
} else {
  for (const product of await fetchProducts()) {
    const { id, nombre } = await addProduct(product);
    console.log(`Creado: ${nombre} (id: ${id})`);
  }
}
