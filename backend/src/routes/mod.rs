pub mod auth;
pub mod dates;
pub mod links;
pub mod subjects;
pub mod tasks;

use axum::http::StatusCode;
use sqlx::PgPool;
use uuid::Uuid;

/// Verifica que una materia exista y pertenezca al usuario autenticado.
pub async fn verify_subject_ownership(
    db: &PgPool,
    subject_id: Uuid,
    user_id: Uuid,
) -> Result<(), (StatusCode, String)> {
    let exists = sqlx::query_scalar::<_, bool>(
        "SELECT EXISTS(SELECT 1 FROM subjects WHERE id = $1 AND user_id = $2)",
    )
    .bind(subject_id)
    .bind(user_id)
    .fetch_one(db)
    .await
    .map_err(|e| {
        tracing::error!("Error verificando pertenencia de materia: {:?}", e);
        (
            StatusCode::INTERNAL_SERVER_ERROR,
            "Error al verificar la materia".to_string(),
        )
    })?;

    if !exists {
        return Err((
            StatusCode::BAD_REQUEST,
            "La materia seleccionada no existe".to_string(),
        ));
    }

    Ok(())
}

/// Valida que un texto no supere la longitud máxima de caracteres permitida.
pub fn validate_max_len(
    field_name: &str,
    value: &str,
    max_chars: usize,
) -> Result<(), (StatusCode, String)> {
    if value.chars().count() > max_chars {
        return Err((
            StatusCode::BAD_REQUEST,
            format!(
                "El campo {} no puede superar los {} caracteres",
                field_name, max_chars
            ),
        ));
    }
    Ok(())
}
