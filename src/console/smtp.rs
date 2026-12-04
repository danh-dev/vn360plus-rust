use laravel::Application;
use laravel::console::{Console, command};
use laravel::mail::{self, Message};

/// Send one SMTP test email through the configured VN360Plus mailer.
#[command("mail:smoke")]
async fn send_test_email(
    /// Address of the test inbox.
    recipient: String,
    app: &Application,
    console: &mut Console,
) -> laravel::Result<()> {
    if saola_kit::smtp::env_mailer(app.config()) != "smtp" {
        return Err(laravel::Error::msg(
            "Set MAIL_MAILER=smtp before running mail:smoke.",
        ));
    }

    mail::to(recipient.as_str())
        .send(
            Message::new()
                .subject("VN360Plus SMTP test")
                .text("This message verifies the VN360Plus Rust SMTP configuration."),
        )
        .await?;

    console.success("SMTP relay accepted the test email.");
    Ok(())
}
