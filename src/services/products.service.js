// Lógica de negocio de productos: valida los datos y decide qué pedirle al modelo.
import * as productsModel from '../models/products.model.js';
import { HttpError } from '../utils/http-error.js';

const isText = (value) => typeof value === 'string' && value.trim() !== '';

// Valida el body y devuelve solo los campos conocidos.
// Así nadie puede guardar propiedades inesperadas en la base.
const parseProduct = (body) => {
  const { nombre, categoria, precio, stock, descripcion, imagen } = body ?? {};
  const errors = [];

  if (!isText(nombre)) errors.push('nombre debe ser un texto');
  if (!isText(categoria)) errors.push('categoria debe ser un texto');
  if (!Number.isFinite(precio) || precio < 0) {
    errors.push('precio debe ser un número mayor o igual a 0');
  }
  if (!Number.isInteger(stock) || stock < 0) {
    errors.push('stock debe ser un número entero mayor o igual a 0');
  }
  // descripcion e imagen son opcionales: solo se validan si vienen en el body
  if (descripcion !== undefined && !isText(descripcion)) {
    errors.push('descripcion debe ser un texto');
  }
  if (imagen !== undefined && !isText(imagen)) {
    errors.push('imagen debe ser un texto');
  }

  if (errors.length > 0) {
    throw new HttpError(400, `Datos inválidos: ${errors.join('; ')}`);
  }

  const product = {
    nombre: nombre.trim(),
    categoria: categoria.trim(),
    precio,
    stock,
  };
  // Firestore rechaza valores undefined: se agregan solo si llegaron
  if (descripcion !== undefined) product.descripcion = descripcion.trim();
  if (imagen !== undefined) product.imagen = imagen.trim();

  return product;
};

// Devuelve todos los productos, o solo los de una categoría si se indicó
export const listProducts = (category) =>
  category
    ? productsModel.getByCategory(category)
    : productsModel.getAll();

// Busca un producto y lanza 404 si no existe
export const findProduct = async (id) => {
  // Una "/" en el id apuntaría a otra ruta de Firestore: ningún producto la tiene
  const product = id.includes('/') ? null : await productsModel.getById(id);
  if (!product) throw new HttpError(404, `No existe un producto con id ${id}`);
  return product;
};

export const addProduct = (body) => productsModel.create(parseProduct(body));

export const editProduct = async (id, body) => {
  const changes = parseProduct(body);
  const product = await findProduct(id); // Corta con 404 si no existe
  await productsModel.update(id, changes);
  // Une los datos guardados con los cambios para devolver el producto completo
  return { ...product, ...changes };
};

// Devuelve el producto borrado para que el cliente sepa qué se eliminó
export const removeProduct = async (id) => {
  const product = await findProduct(id);
  await productsModel.remove(id);
  return product;
};
