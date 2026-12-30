// Controladores de productos: traducen entre HTTP y los servicios.
// No necesitan try/catch: Express 5 envía los errores de las funciones async
// directamente al middleware errorHandler.
import * as productsService from '../services/products.service.js';

// GET /api/products  (opcional: ?category=remeras)
export const getProducts = async (req, res) => {
  const data = await productsService.listProducts(req.query.category);
  res.json({ message: 'Productos encontrados', data });
};

// GET /api/products/:id
export const getProduct = async (req, res) => {
  const data = await productsService.findProduct(req.params.id);
  res.json({ message: 'Producto encontrado', data });
};

// POST /api/products/create  -> 201 significa "recurso creado"
export const createProduct = async (req, res) => {
  const data = await productsService.addProduct(req.body);
  res.status(201).json({ message: 'Producto creado', data });
};

// PUT /api/products/:id
export const updateProduct = async (req, res) => {
  const data = await productsService.editProduct(req.params.id, req.body);
  res.json({ message: 'Producto actualizado', data });
};

// DELETE /api/products/:id
export const deleteProduct = async (req, res) => {
  const data = await productsService.removeProduct(req.params.id);
  res.json({ message: 'Producto eliminado', data });
};
