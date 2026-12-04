use laravel::prelude::*;

use crate::http::saola;

pub fn routes(route: &mut Router) {
    route.get("/", crate::modules::community::web_home::home);
    route.get("/_saola/context/{context}", saola::context_state);

    route.fallback(async || laravel::abort(404));
}
