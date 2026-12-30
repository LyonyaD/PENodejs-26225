// Rutas de autenticación. En index.js se montan sobre /auth.
import { Router } from 'express';
import { login } from '../controllers/auth.controller.js';

const router = Router();

router.post('/login', login);

export default router;
