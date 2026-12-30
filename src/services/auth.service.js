// Lógica de autenticación: valida las credenciales y genera el token.
import { env } from '../config/env.js';
import { createToken } from '../utils/token.js';
import { HttpError } from '../utils/http-error.js';

export const loginService = (email, password) => {
  // El usuario autorizado se define en variables de entorno, no en el código
  const isValid = email === env.admin.email && password === env.admin.password;

  // No aclaramos cuál de los dos datos falló, para no darle pistas a un atacante
  if (!isValid) {
    throw new HttpError(401, 'Credenciales inválidas');
  }

  return createToken({ id: 1, email });
};
