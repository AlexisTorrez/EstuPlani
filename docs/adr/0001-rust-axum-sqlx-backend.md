# 1. Usar Rust con Axum y SQLx para el Backend REST

- **Estado:** Accepted
- **Fecha:** 2026-12-30

## Contexto
EstuPlani necesita una API REST multi-usuario con PostgreSQL que pueda correr en infraestructura gratuita o de muy bajo costo (como el Free Tier de Render con límites estrictos de memoria RAM y CPU), manteniendo latencias bajas y seguridad en el manejo de datos académicos.

## Opciones Consideradas
1. **Node.js (Express / Fastify) + Prisma:** Ecosistema rápido para prototipar, pero mayor consumo base de memoria RAM, pausas de Garbage Collector y sobrecarga de ORM en runtime.
2. **Python (FastAPI) + SQLAlchemy:** Muy productivo para CRUDs, aunque con mayor huella de memoria en contenedores y tipado dinámico en runtime.
3. **Rust (Axum + Tokio + SQLx):** Binario nativo sin Garbage Collector, consumo mínimo de memoria (< 30 MB en reposo), concurrencia asíncrona y control directo de SQL parametrizado.

## Decisión
Usaremos **Rust** con **Axum** sobre **Tokio** y **SQLx** como stack del backend en `backend/`.

## Consecuencias
- **Positivas:** Imagen Docker final liviana (`debian:bookworm-slim` con binario único), bajo uso de RAM en planes gratuitos y verificación estricta de tipos en compilación.
- **Negativas:** Tiempos de compilación iniciales más altos en CI/Docker y curva de aprendizaje mayor que Node.js o Python para colaboradores nuevos.
- **Mitigación:** Uso de `Swatinem/rust-cache` en GitHub Actions y compilación multi-stage en `Dockerfile`.
