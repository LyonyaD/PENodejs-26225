// Protege rutas: solo deja pasar peticiones con un token válido.
import { verifyToken } from '../utils/token.js';
import { HttpError } from '../utils/http-error.js';

export const authentication = (req, res, next) => {
  // El header esperado es: "Authorization: Bearer <token>"
  const [scheme, token] = (req.headers.authorization ?? '').split(' ');

  // 401: no se identificó
  if (scheme !== 'Bearer' || !token) {
    throw new HttpError(401, 'Falta el token de autenticación');
  }

  try {
    req.user = verifyToken(token); // Deja los datos del usuario disponibles
  } catch {
    // 403: mandó un token, pero no sirve
    throw new HttpError(403, 'Token inválido o vencido');
  }

  next();
};
