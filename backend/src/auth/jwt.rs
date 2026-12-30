use chrono::{Duration, Utc};
use jsonwebtoken::{decode, encode, DecodingKey, EncodingKey, Header, Validation};
use serde::{Deserialize, Serialize};
use uuid::Uuid;

#[derive(Debug, Serialize, Deserialize)]
pub struct Claims {
    pub sub: String, // User UUID
    pub email: String,
    pub exp: usize,
}

pub fn create_jwt(
    user_id: &Uuid,
    email: &str,
    secret: &str,
) -> Result<String, jsonwebtoken::errors::Error> {
    let expiration = Utc::now()
        .checked_add_signed(Duration::days(30))
        .expect("valid timestamp")
        .timestamp() as usize;

    let claims = Claims {
        sub: user_id.to_string(),
        email: email.to_string(),
        exp: expiration,
    };

    encode(
        &Header::default(),
        &claims,
        &EncodingKey::from_secret(secret.as_bytes()),
    )
}

pub fn verify_jwt(token: &str, secret: &str) -> Result<Claims, jsonwebtoken::errors::Error> {
    let token_data = decode::<Claims>(
        token,
        &DecodingKey::from_secret(secret.as_bytes()),
        &Validation::default(),
    )?;

    Ok(token_data.claims)
}

#[cfg(test)]
mod tests {
    use super::{create_jwt, verify_jwt};
    use uuid::Uuid;

    #[test]
    fn creates_and_verifies_valid_jwt() {
        let user_id = Uuid::new_v4();
        let email = "estudiante@universidad.edu";
        let secret = "super_secret_test_key_with_more_than_32_bytes";

        let token = create_jwt(&user_id, email, secret).expect("JWT creation should succeed");
        let claims = verify_jwt(&token, secret).expect("JWT verification should succeed");

        assert_eq!(claims.sub, user_id.to_string());
        assert_eq!(claims.email, email);
    }

    #[test]
    fn rejects_jwt_with_wrong_secret() {
        let user_id = Uuid::new_v4();
        let token = create_jwt(&user_id, "a@b.com", "secret_one_123456789012345678901234")
            .expect("JWT creation should succeed");

        let result = verify_jwt(&token, "secret_two_123456789012345678901234");
        assert!(result.is_err());
    }

    #[test]
    fn rejects_malformed_jwt() {
        let result = verify_jwt("not.a.valid.jwt", "secret");
        assert!(result.is_err());
    }
}
