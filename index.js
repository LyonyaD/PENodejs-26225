// Punto de entrada de la API: crea el servidor y conecta todas las piezas.
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { env } from './src/config/env.js';
import authRouter from './src/routes/auth.routes.js';
import productsRouter from './src/routes/products.routes.js';
import { requestLogger } from './src/middlewares/request-logger.js';
import { notFound, errorHandler } from './src/middlewares/error-handler.js';

const app = express();

// --- Middlewares globales: se ejecutan en orden, en cada petición ---
app.use(requestLogger); // Muestra en consola qué se pidió
app.use(cors()); // Permite que un frontend de otro origen consulte la API
app.use(bodyParser.json()); // Convierte el body JSON en un objeto: req.body

// --- Rutas ---
// Ruta de bienvenida: sirve para comprobar rápido que la API está en línea
app.get('/', (req, res) => {
  res.json({ message: 'API de productos funcionando' });
});
app.use('/auth', authRouter); // POST /auth/login
app.use('/api/products', productsRouter); // CRUD de productos

// --- Manejo de errores: va al final para atrapar lo que nadie respondió ---
app.use(notFound); // 404 para rutas que no existen
app.use(errorHandler); // Errores lanzados en cualquier capa

// En Vercel no hace falta abrir un puerto: la plataforma usa la app exportada.
if (!process.env.VERCEL) {
  app.listen(env.port, () => {
    console.log(`Servidor escuchando en http://localhost:${env.port}`);
  });
}

export default app;
