// Rutas de productos. En index.js se montan sobre /api/products.
import { Router } from 'express';
import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/products.controller.js';
import { authentication } from '../middlewares/authentication.js';

const router = Router();

// Públicas: cualquiera puede ver el catálogo
router.get('/', getProducts);
router.get('/:id', getProduct);

// Protegidas: "authentication" corre antes que el controlador
router.post('/create', authentication, createProduct);
router.put('/:id', authentication, updateProduct);
router.delete('/:id', authentication, deleteProduct);

export default router;
