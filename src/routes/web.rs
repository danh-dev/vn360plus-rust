use laravel::prelude::*;

use crate::http::handlers::welcome;
use crate::http::saola;

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);
    route.get("/_saola/context/{context}", saola::context_state);

    route.fallback(async || laravel::abort(404));
}
