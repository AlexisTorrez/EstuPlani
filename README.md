# EstuPlani

**Organizador académico full-stack para estudiantes universitarios** — centraliza fechas de exámenes y entregas con cuenta regresiva, tareas pendientes, notas con autoguardado y recursos por materia, con autenticación Google OAuth 2.0 y un **Modo Demo interactivo** sin necesidad de registro.

![Rust](https://img.shields.io/badge/Rust-Axum%20%2B%20SQLx-000000?style=flat-square&logo=rust)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![React](https://img.shields.io/badge/React-18%20%2B%20TypeScript-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

> **Demo en vivo:** [https://estu-plani.vercel.app/](https://estu-plani.vercel.app/) *(podés probar todas las funciones al instante haciendo clic en **"Probar demo interactiva al instante"**, sin registro ni contraseñas).*

---

## Capturas de Pantalla

### Dashboard — Modo Oscuro
![Dashboard en Modo Oscuro](docs/screenshots/dashboard-dark.png)

### Materias, Notas con Autoguardado y Enlaces
![Vista de Materias](docs/screenshots/materias.png)

<details>
<summary>Ver más capturas (Modo Claro y Vista Mobile)</summary>

#### Dashboard — Modo Claro
![Dashboard en Modo Claro](docs/screenshots/dashboard-light.png)

#### Vista Mobile (Celular)
<img src="docs/screenshots/mobile-login.png" alt="Vista Mobile" width="320" />

</details>

---

## El Problema y la Solución

Los estudiantes universitarios suelen dispersar su organización entre calendarios genéricos, listas de tareas sueltas, blocs de notas y marcadores del navegador. **EstuPlani** unifica todo ese flujo por materia en una interfaz rápida, responsiva y con modo claro/oscuro:

- **Tablero de Fechas Importantes**: ordenamiento cronológico automático con indicador dinámico de días restantes (`Faltan X días` / `Vencido`) y filtrado por materia o eventos personales (`Sin Categoría`).
- **Lista de Tareas (To-Do)**: tareas con fecha límite opcional, toggle optimista de estado completado y filtros (`Pendientes`, `Completadas`, `Todas`).
- **Espacio por Materia**: vista unificada con sus fechas, tareas, **notas de cursada con autoguardado** y **enlaces útiles** validados.
- **Modo Demo Instantáneo**: permite explorar y editar datos de ejemplo localmente (`localStorage`) con un clic, sin crear cuenta ni configurar OAuth.
- **Autenticación Multi-usuario**: inicio de sesión con **Google OAuth 2.0** y sesiones stateless mediante **JWT** firmado por el backend.

---

## Arquitectura

```mermaid
flowchart LR
    User["Estudiante / Navegador"] -->|SPA React + TS| FE["Frontend (Vite / Vercel)"]
    User -->|Modo Demo Local| LS["localStorage"]
    FE -->|REST JSON + Bearer JWT| BE["Backend API (Rust + Axum)"]
    FE -->|Google Identity Services| Google["Google OAuth 2.0"]
    BE -->|Verifica Token| Google
    BE -->|SQLx Async Pool| DB[("PostgreSQL 16 / Neon")]
```

### Decisiones Técnicas Destacadas
> Documentadas formalmente en [`docs/adr/`](docs/adr/):
> - [ADR-0001: Rust + Axum + SQLx para el Backend REST](docs/adr/0001-rust-axum-sqlx-backend.md)
> - [ADR-0002: Google OAuth 2.0 + JWT Stateless](docs/adr/0002-google-oauth-and-stateless-jwt.md)
> - [ADR-0003: Modo Demo interactivo en localStorage](docs/adr/0003-localstorage-demo-mode.md)

- **Backend en Rust (`Axum` + `Tokio` + `SQLx`)**: bajo consumo de memoria, concurrencia asíncrona sin pausas de Garbage Collector y migraciones SQL automáticas al iniciar.
- **Seguridad Aplicada**:
  - Validación estricta del claim `aud` / `azp` en tokens de Google OAuth para evitar ataques de sustitución de tokens.
  - Sanitización de URLs en enlaces (solo esquemas `http://` y `https://`, bloqueando `javascript:`, `data:` y `vbscript:`).
  - Cabeceras HTTP de seguridad (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`).
  - Límite de tamaño de payload (`256 KB`) y validación obligatoria de `JWT_SECRET` en producción.
- **Frontend en React + TypeScript**: diseño modular con variables CSS (tema claro/oscuro persistente), actualizaciones optimistas en tareas y capa de API desacoplada con soporte transparente para Modo Demo.

---

## Estructura del Repositorio

```text
EstuPlani/
├── backend/                # API REST en Rust (Axum, SQLx, JWT, Google OAuth)
│   ├── migrations/         # Esquema inicial PostgreSQL e índices
│   └── src/
│       ├── auth/           # Verificación Google OAuth, JWT y middleware AuthUser
│       ├── models/         # DTOs y modelos de dominio
│       └── routes/         # Endpoints /api/auth, /subjects, /dates, /tasks, /links
├── frontend/               # SPA en React + TypeScript + Vite
│   └── src/
│       ├── api/            # Cliente HTTP y almacenamiento local para Modo Demo
│       ├── components/     # Navbar, modales, tarjetas de fechas y tareas
│       ├── context/        # AuthContext y ThemeContext
│       └── pages/          # LoginPage, Dashboard y SubjectsPage
├── docker-compose.yml      # PostgreSQL 16 local para desarrollo
├── Dockerfile              # Imagen multi-stage del backend para producción
├── DEPLOYMENT.md           # Guía de despliegue gratuito (Vercel + Render + Neon)
└── PLAN.md                 # Plan de arquitectura y modelo relacional
```

---

## Cómo Ejecutar en Local

### Requisitos previos
- [Docker](https://www.docker.com/) (para PostgreSQL)
- [Rust / Cargo](https://rustup.rs/) (1.80+)
- [Node.js](https://nodejs.org/) (18+)

### 1. Levantar la base de datos
```bash
docker compose up -d
```
Esto inicia PostgreSQL 16 en el puerto `5433` (`estuplanidb`).

### 2. Iniciar el Backend (Rust)
```bash
cd backend
cp .env.example .env
# Ajusta DATABASE_URL a: postgres://estuplani:estuplani_password@localhost:5433/estuplanidb
# y ENVIRONMENT=development si corres en local
cargo run
```
El servidor quedará escuchando en `http://localhost:3001` y ejecutará `migrations/0001_init.sql` automáticamente.

### 3. Iniciar el Frontend (React + Vite)
```bash
cd frontend
cp .env.example .env
# En desarrollo local deja VITE_API_URL vacío para usar el proxy /api de Vite
npm install
npm run dev
```
Abrí `http://localhost:5173`. Podés usar el botón de **Modo Demo** inmediatamente sin configurar credenciales de Google.

---

## Despliegue en Producción

Consulta la guía paso a paso en [DEPLOYMENT.md](DEPLOYMENT.md) para desplegar el stack completo en la nube con costo $0 (**Vercel** + **Render** + **Neon**).

---

## Licencia

Este proyecto está bajo la licencia MIT. Consulta el archivo [LICENSE](LICENSE) para más detalles.
