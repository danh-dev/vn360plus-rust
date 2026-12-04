mod blog;
mod inspire;
mod language;
mod permissions;
mod smtp;

use laravel::schedule::{self, Schedule};

#[schedule::tasks]
fn schedule(schedule: &mut Schedule) {
    schedule.command("inspire").hourly();
}
