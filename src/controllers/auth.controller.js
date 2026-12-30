// Controlador de autenticación: recibe la petición y arma la respuesta.
import { loginService } from '../services/auth.service.js';
import { HttpError } from '../utils/http-error.js';

export const login = (req, res) => {
  // Si no llega body, "?? {}" evita que falle la desestructuración
  const { email, password } = req.body ?? {};

  if (!email || !password) {
    throw new HttpError(400, 'Los campos email y password son obligatorios');
  }

  const token = loginService(email, password);
  res.json({ message: 'Login exitoso', token });
};
