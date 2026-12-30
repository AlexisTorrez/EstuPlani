-- Migración 0002: Optimización de índices compuestos según patrones reales de consulta

-- Optimiza el listado ordenado de tareas en GET /api/tasks:
-- ORDER BY is_completed ASC, due_date ASC NULLS LAST, created_at DESC
CREATE INDEX IF NOT EXISTS idx_tasks_user_order
    ON tasks (user_id, is_completed ASC, due_date ASC NULLS LAST, created_at DESC);

-- Optimiza el listado de enlaces por usuario y materia en GET /api/subjects/:id
CREATE INDEX IF NOT EXISTS idx_links_user_subject_created
    ON links (user_id, subject_id, created_at ASC);

-- Elimina índice redundante cubierto por la restricción UNIQUE(user_id, name) en subjects
DROP INDEX IF EXISTS idx_subjects_user_id;
