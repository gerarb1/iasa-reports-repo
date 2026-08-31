# Instituto API - Backend

Este es el backend para la Plataforma de Gestión de Investigación Científica, construido con [Hono](https://hono.dev/), [Supabase](https://supabase.com/), y [Cloudflare Workers](https://workers.cloudflare.com/).

## Estructura del Proyecto

El proyecto está diseñado para desplegarse en Cloudflare Workers y utiliza Supabase para la base de datos (PostgreSQL), Autenticación y potencialmente almacenamiento (o R2 de Cloudflare).

## Endpoints de la API

A continuación se detalla la lista de endpoints disponibles, el rol requerido y su propósito, para facilitar la integración con el frontend.

| Método | Ruta | Rol | Descripción |
| --- | --- | --- | --- |
| GET | `/api/trabajos` | todos | Lista trabajos (filtrado por rol vía RLS/middleware) |
| POST | `/api/trabajos` | investigador | Crea un trabajo |
| GET | `/api/trabajos/:id` | según asignación | Detalle + versiones + comentarios |
| PATCH | `/api/trabajos/:id/estado` | revisor, admin | Cambia estado, genera notificación |
| POST | `/api/trabajos/:id/versiones` | investigador | Registra nueva versión (usa presigned URL primero) |
| GET | `/api/trabajos/:id/comentarios` | según asignación | Lista comentarios |
| POST | `/api/trabajos/:id/comentarios` | revisor, investigador | Nuevo comentario |
| GET/PUT | `/api/trabajos/:id/tabla-datos` | revisor | Leer/editar la tabla de datos científicos |
| POST | `/api/uploads/presign` | según asignación | Devuelve URL prefirmada de R2 |
| GET | `/api/notificaciones` | todos | Notificaciones del usuario |
| GET | `/api/admin/dashboard` | admin | Métricas agregadas |
| POST/PATCH| `/api/usuarios` | admin | CRUD de cuentas |

## Flujo de Autenticación para el Frontend

1. Utiliza `supabase-js` directamente contra Supabase Auth en el frontend para gestionar el login/logout y la sesión.
2. Esto te devolverá un `access_token`.
3. Envía ese token en cada llamada a esta API utilizando el header: `Authorization: Bearer <TU_TOKEN>`.

### Variables de Entorno Necesarias en el Frontend

El frontend necesitará las siguientes variables de entorno para inicializar el cliente de Supabase:

- `VITE_SUPABASE_URL`: La URL de tu proyecto de Supabase.
- `VITE_SUPABASE_ANON_KEY`: La clave pública anónima de tu proyecto de Supabase.

## Scripts Disponibles

- `pnpm dev`: Inicia el servidor de desarrollo local usando Wrangler.
- `pnpm build`: Compila el código TypeScript.
- `pnpm deploy`: Despliega la API a Cloudflare Workers.

## Configuración Inicial

1. Completa las credenciales en `wrangler.toml` (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` y variables de R2).
2. Ejecuta los scripts SQL de la carpeta `db/` en tu base de datos Supabase para crear las tablas y políticas.
