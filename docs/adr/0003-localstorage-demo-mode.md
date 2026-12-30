# 3. Implementar Modo Demo Interactivo en localStorage

- **Estado:** Accepted
- **Fecha:** 2026-12-30

## Contexto
EstuPlani forma parte de un portfolio técnico. Un recruiter o visitante que abre la aplicación por primera vez rara vez quiere autenticarse con su cuenta personal de Google solo para evaluar la interfaz y las funcionalidades.

## Opciones Consideradas
1. **Capturas de pantalla estáticas en el README:** Cero mantenimiento en código, pero no permite probar la interactividad real (filtros, autoguardado de notas, toggle de tareas).
2. **Cuenta demo compartida en PostgreSQL:** Refleja la API real, pero sufre contaminación entre visitantes concurrentes y requiere limpieza periódica en la base de datos.
3. **Modo Demo local en `localStorage` (`demoStorage.ts`):** Simula la capa de API en el navegador con datos académicos realistas y permite crear, editar y borrar sin tocar el backend ni la BD.

## Decisión
Implementaremos un **Modo Demo interactivo** respaldado por `localStorage` en `frontend/src/api/demoStorage.ts`, activable con un clic desde la pantalla de login.

## Consecuencias
- **Positivas:** Cero fricción para evaluadores y recruiters, sin costos ni suciedad en PostgreSQL, y experiencia completa incluso si el backend está dormido en un plan gratuito.
- **Negativas:** Duplica la lógica CRUD y de negocio en el cliente, lo que puede generar divergencias respecto a PostgreSQL (como ocurrió con el comportamiento `ON DELETE SET NULL` al borrar materias).
- **Mitigación:** Cubrimos `demoStorage.ts` con tests unitarios en Vitest (`demoStorage.test.ts`) para garantizar paridad con las reglas del modelo relacional.
