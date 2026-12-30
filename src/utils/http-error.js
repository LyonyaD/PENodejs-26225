// Error con código de estado HTTP. Permite que cualquier capa haga
// "throw new HttpError(404, '...')" y que errorHandler arme la respuesta.
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
