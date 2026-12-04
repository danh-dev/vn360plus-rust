use laravel::str::Uuid;
use laravel::auth::{Authenticatable, RememberToken};
use laravel::hash::PasswordHash;
use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;
use saola_permission::{PermissionSubject, SubjectId};

/// Core authentication identity (`users` table).
/// Profile details live in `modules::profile::UserProfile`, privacy/settings in
/// `modules::profile::UserPreference`, and live online presence in `modules::presence`.
#[model]
#[derive(Authenticatable)]
pub struct User {
    pub id: Uuid,
    pub username: String,
    pub email: String,
    pub email_verified_at: Option<Timestamp>,
    #[serde(skip)]
    pub password: PasswordHash,
    #[serde(skip)]
    pub remember_token: Option<RememberToken>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl PermissionSubject for User {
    fn permission_subject_id(&self) -> SubjectId {
        SubjectId::Text(self.id.to_string())
    }

    fn permission_subject_type(&self) -> &'static str {
        "App\\Modules\\User\\Models\\User"
    }
}

#[factory(User)]
pub struct UserFactory;

impl UserFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<User> {
        let username: String = fake
            .unique()
            .user_name()
            .to_ascii_lowercase()
            .chars()
            .filter(|c| c.is_ascii_alphanumeric() || *c == '_' || *c == '.')
            .take(30)
            .collect();
        create!(User {
            username: username,
            email: fake.unique().email(),
            email_verified_at: laravel::now(),
            password: "password",
        })
    }

    pub fn unverified(self) -> Self {
        self.state(|user, _| user.email_verified_at(None::<Timestamp>))
    }
}

impl From<&User> for laravel::mail::Address {
    fn from(user: &User) -> Self {
        laravel::mail::Address::new(&user.email).with_name(&user.username)
    }
}
