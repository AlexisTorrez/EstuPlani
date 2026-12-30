# 2. Autenticación con Google OAuth 2.0 y JWT Stateless

- **Estado:** Accepted
- **Fecha:** 2026-12-30

## Contexto
Cada estudiante debe tener sus materias, fechas, tareas y enlaces aislados por cuenta (`user_id`), sin fricción de registro ni riesgos asociados al almacenamiento y recuperación de contraseñas propias.

## Opciones Consideradas
1. **Email y contraseña propios (Argon2 + sesiones en BD):** Control total sin terceros, pero exige flujos de verificación de email, reset de contraseña, protección contra fuerza bruta y consultas de sesión en cada request.
2. **Google OAuth 2.0 + sesiones stateful en PostgreSQL:** Permite revocación inmediata de sesiones, pero agrega una lectura a PostgreSQL en cada endpoint autenticado.
3. **Google OAuth 2.0 + JWT stateless firmado (HS256):** El backend valida la credencial de Google (`id_token` o `access_token` verificando `aud`/`azp`), realiza upsert del usuario y emite un JWT propio verificado en memoria en cada petición.

## Decisión
Usaremos **Google OAuth 2.0** combinado con **JWT stateless** firmado por el backend para autenticar las rutas de `/api`.

## Consecuencias
- **Positivas:** Cero almacenamiento de contraseñas, inicio de sesión en un clic y validación de rutas sin golpear PostgreSQL por sesión.
- **Negativas:** Un JWT emitido sigue siendo válido hasta su expiración (`30 días` actualmente) salvo que se incorpore una lista de revocación o rotación de `JWT_SECRET`.
- **Mitigación:** Exigimos `JWT_SECRET` >= 32 caracteres en producción (`Config::from_env`) y validación estricta de `aud`/`azp` contra `GOOGLE_CLIENT_ID`.
