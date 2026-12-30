// Manejo centralizado de errores: todas las respuestas de error salen de acá.

// Se ejecuta cuando ninguna ruta coincidió con la petición
export const notFound = (req, res) => {
  res.status(404).json({
    message: `La ruta ${req.method} ${req.originalUrl} no existe`,
  });
};

// Express reconoce un manejador de errores porque recibe 4 parámetros,
// por eso "next" tiene que estar aunque no se use.
export const errorHandler = (error, req, res, next) => {
  // Los HttpError y los errores de body-parser (JSON mal escrito) traen su status.
  // Todo lo demás, como una falla de Firestore, es un 500.
  const status = error.status ?? 500;

  if (status >= 500) {
    console.error(error); // El detalle queda en el servidor, no se le muestra al cliente
    return res.status(status).json({ message: 'Error interno del servidor' });
  }

  const message =
    error.type === 'entity.parse.failed'
      ? 'El body no es un JSON válido'
      : error.message;
  res.status(status).json({ message });
};
