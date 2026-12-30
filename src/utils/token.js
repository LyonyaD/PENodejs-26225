// Funciones para crear y verificar los JSON Web Tokens (JWT).
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

// Crea un token firmado que vence en 1 hora. No se guardan datos sensibles:
// cualquiera puede leer el contenido de un JWT, aunque no modificarlo.
export const createToken = ({ id, email }) =>
  jwt.sign({ id, email }, env.jwtSecret, { expiresIn: '1h' });

// Devuelve los datos del token, o lanza un error si es falso o está vencido
export const verifyToken = (token) => jwt.verify(token, env.jwtSecret);
