// Carga productos de ejemplo en Firestore. Uso: npm run seed
// Ejecutarlo una sola vez: cada ejecución vuelve a agregar los productos.
import { addProduct } from '../src/services/products.service.js';

const products = [
  { nombre: 'Remera Rex', categoria: 'remeras', precio: 15000, stock: 25 },
  { nombre: 'Buzo canguro', categoria: 'abrigos', precio: 42000, stock: 10 },
  { nombre: 'Zapatillas urbanas', categoria: 'calzado', precio: 89000, stock: 8 },
  { nombre: 'Gorra negra', categoria: 'accesorios', precio: 12000, stock: 30 },
];

for (const product of products) {
  const { id, nombre } = await addProduct(product);
  console.log(`Creado: ${nombre} (id: ${id})`);
}
