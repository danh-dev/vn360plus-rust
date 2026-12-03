use std::io;
use std::time::Duration;

use laravel::testing::prelude::*;
use tokio::io::{AsyncBufReadExt, AsyncWriteExt, BufReader};
use tokio::net::TcpListener;
use tokio::time::timeout;

#[laravel::test]
async fn smtp_smoke_requires_the_smtp_mailer(app: Application) {
    app.command_args(["mail:smoke", "smoke@example.test"])
        .await
        .assert_failed()
        .assert_error_output_contains("Set MAIL_MAILER=smtp");
}

#[tokio::test]
async fn smtp_smoke_delivers_one_message_to_the_requested_inbox() -> laravel::Result<()> {
    let listener = TcpListener::bind("127.0.0.1:0").await?;
    let port = listener.local_addr()?.port().to_string();
    let relay = tokio::spawn(timeout(Duration::from_secs(10), receive_message(listener)));

    let app = app::testing::configure()
        .with_envs([
            ("MAIL_MAILER", "smtp"),
            ("MAIL_SCHEME", "none"),
            ("MAIL_HOST", "127.0.0.1"),
            ("MAIL_PORT", port.as_str()),
            ("MAIL_USERNAME", ""),
            ("MAIL_PASSWORD", ""),
            ("MAIL_FROM_ADDRESS", "vn360plus@example.test"),
        ])
        .create();

    app.command_args(["mail:smoke", "smoke@example.test"])
        .await
        .assert_successful()
        .assert_error_output_contains("SMTP relay accepted the test email");

    let (recipients, message) = relay.await.expect("SMTP test relay task")??;
    assert_eq!(recipients, ["RCPT TO:<smoke@example.test>"]);
    assert!(message.contains("Subject: VN360Plus SMTP test"));
    assert!(message.contains("This message verifies the VN360Plus Rust SMTP configuration."));

    Ok(())
}

async fn receive_message(listener: TcpListener) -> io::Result<(Vec<String>, String)> {
    let (mut stream, _) = listener.accept().await?;
    let (reader, mut writer) = stream.split();
    let mut lines = BufReader::new(reader).lines();
    writer.write_all(b"220 local SMTP test relay\r\n").await?;

    let mut recipients = Vec::new();
    let mut message = String::new();
    while let Some(line) = lines.next_line().await? {
        let reply = match line.split_whitespace().next() {
            Some("EHLO" | "MAIL") => "250 OK\r\n",
            Some("RCPT") => {
                recipients.push(line);
                "250 OK\r\n"
            }
            Some("DATA") => {
                writer.write_all(b"354 End with a dot\r\n").await?;
                loop {
                    let line = lines.next_line().await?.ok_or_else(|| {
                        io::Error::new(io::ErrorKind::UnexpectedEof, "message ended before final dot")
                    })?;
                    if line == "." {
                        break;
                    }
                    message.push_str(&line);
                    message.push('\n');
                }
                "250 Accepted\r\n"
            }
            Some("QUIT") => {
                writer.write_all(b"221 Goodbye\r\n").await?;
                break;
            }
            _ => "500 Unexpected command\r\n",
        };
        writer.write_all(reply.as_bytes()).await?;
    }
    Ok((recipients, message))
}
