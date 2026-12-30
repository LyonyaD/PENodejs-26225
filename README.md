# API REST de productos

Proyecto final del curso Back-End / Node JS. Permite leer, crear, actualizar y eliminar los productos de una tienda. Usa Express, guarda los datos en Firestore y protege las operaciones de escritura con JWT.

**API publicada:** https://pe-nodejs-26225.vercel.app

## Instalación

Requiere Node.js 24 (versión 24.12 o superior).

```bash
npm install
cp .env.example .env   # completar los valores
npm run seed           # opcional: importa los productos de Fake Store API
npm run start
```

La API queda disponible en `http://localhost:3000`.

| Script | Qué hace |
| --- | --- |
| `npm run start` | Inicia el servidor |
| `npm run dev` | Inicia el servidor y lo reinicia al guardar cambios |
| `npm run seed` | Importa los productos de [Fake Store API](https://fakestoreapi.com/); no hace nada si ya hay productos |
| `npm run pre-entrega -- GET products` | Ejecuta la pre-entrega |

## Firestore

Crear una base de Firestore en Firebase y publicar estas reglas:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{id} {
      allow read, write: if true;
    }
  }
}
```

Limitación conocida: el JWT protege la API, pero con estas reglas quien conozca los datos del proyecto de Firebase puede escribir directamente en la colección. Son adecuadas para un trabajo práctico, no para datos reales.

## Despliegue en Vercel

1. Importar el repositorio de GitHub en Vercel.
2. Antes de desplegar, cargar en **Environment Variables** todas las variables de `.env.example`, excepto `PORT`. Si falta alguna obligatoria, la API no arranca.
3. Desplegar y abrir la URL: `/` debe responder `API de productos funcionando`.

## Endpoints

| Método | Ruta | Token | Descripción |
| --- | --- | --- | --- |
| POST | `/auth/login` | No | Devuelve el Bearer token |
| GET | `/api/products` | No | Lista los productos. Filtro opcional: `?category=electronics` |
| GET | `/api/products/:id` | No | Devuelve un producto |
| POST | `/api/products/create` | Sí | Crea un producto |
| PUT | `/api/products/:id` | Sí | Actualiza un producto (requiere todos los campos) |
| DELETE | `/api/products/:id` | Sí | Elimina un producto |

Las rutas con token necesitan el header `Authorization: Bearer <token>`. El token vence en 1 hora.

### Login

```json
{ "email": "usuario@ejemplo.com", "password": "contraseña" }
```

### Crear o actualizar un producto

```json
{ "nombre": "Remera Rex", "categoria": "remeras", "precio": 15000, "stock": 25 }
```

Además se pueden enviar `descripcion` e `imagen` (opcionales, textos no vacíos).

### Respuestas

Las operaciones con productos responden `{ "message": "...", "data": ... }`. El login responde `{ "message": "...", "token": "..." }` y los errores, `{ "message": "..." }`.

| Estado | Significado |
| --- | --- |
| 400 | Faltan datos o son inválidos |
| 401 | Credenciales incorrectas o falta el token |
| 403 | Token inválido o vencido |
| 404 | La ruta o el producto no existe |
| 500 | Error interno o falla de Firestore |

## Estructura

```
index.js            Configuración del servidor
src/
  routes/           Define las URLs
  controllers/      Recibe la petición y arma la respuesta
  services/         Validaciones y lógica de negocio
  models/           Acceso a Firestore
  middlewares/      Autenticación, registro de peticiones y errores
  config/           Variables de entorno y conexión con Firebase
  utils/            Funciones de JWT y errores HTTP
scripts/seed.js     Importa los productos de Fake Store API
pre-entrega/        Primera entrega del curso
```
