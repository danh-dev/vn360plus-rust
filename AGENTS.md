# VN360Plus — Laravel for Rust

Bản Rust của vn360plus (bản PHP gốc ở `../vn360plus`). Giao diện là view `.sao` của Saola (biên dịch ra JS cho client + Jinja cho SSR), KHÔNG dùng Inertia/React của skeleton. Kiến trúc nhiều context: xem `docs/ARCHITECTURE.md`.

## Project Layout

- `src/app.rs` — `Application::configure()`: context (`web`, `admin`, `api`), provider của saola-kit/saola-permission, auth, routing, middleware.
- `src/modules/<module>/` — mỗi miền nghiệp vụ là một `SaolaModule`: route cho từng context trong `routes()` (`ctx.is("web" | "api" | "admin")`), bảng trang cho router client ở `PAGES`, handler mỏng (`*handlers.rs`, `web_*.rs`, `*_web.rs`) gọi service dùng chung (`*service.rs`). `tests/architecture.rs` chặn lớp trình bày gọi DB trực tiếp.
- `src/modules/system/` — dịch vụ cấp hệ thống không thuộc context nào (thư, PWA, quyền truy cập).
- `src/http/saola.rs` — render trang (SSR Jinja + phong bì JSON cho SPA), dữ liệu khởi động của client, `Page`.
- `src/routes/` — route ngoài module (`web.rs`: trạng thái context, chuyển hướng `/u/...`, PWA; `channels.rs`: kênh broadcast).
- `src/config/settings.rs` — các nhóm cài đặt quản trị (`__site`, mã nhúng, PWA, bảo trì…).
- `resources/saola/<context>/themes/<theme>/views/` — view `.sao` (nguồn). `npm run build:sao` sinh `resources/js/saola/**` (client) và `resources/views/<context>/**` (Jinja) — đầu ra sinh tự động, đừng sửa tay. `resources/views/_system/app.html` là view hệ thống viết tay.
- Tài nguyên (CSS, ảnh, font, thư viện JS…) mà code Saola dùng nằm trong `resources/saola/`: `assets/` dùng chung, `<context>/assets/` riêng context, `<context>/themes/<slug>/assets/` riêng theme. Không tạo `resources/css` hay `resources/images`. `scripts/publish-assets.sh` (chạy trong `npm run build` / `dev:vite`) chép ra `public/static/saola/` (URL `/static/saola/...`, thư mục ignore, đừng sửa tay).
- `lang/<locale>.json` — sinh bởi `scripts/build-lang.sh` (lang PHP gốc + `resources/lang/admin.*.json`); runtime đọc qua kho ngôn ngữ trong DB (`admin/language.rs`).
- `database/migrations/` — migration Rust; `tests/` — feature test (`#[laravel::test]`, Postgres theo `.env.testing`).

## Commands

- Run tests: `cargo test` (cần Postgres test trong `.env.testing`); kiểm mọi trang SSR: `cargo test --test ssr_pages`
- Biên dịch view: `npm run build:sao` (cần `../saola-compiler/target/debug/rust-saoc`; nguồn giao diện admin lấy từ gói `saola-admin` cargo đã tải qua symlink `.saola-admin`; sửa gói cục bộ thì đặt `SAOLA_ADMIN_DIR=../saola-admin`); kiểm đầu ra đã commit còn mới: `scripts/build-sao.sh --check`
- Run app commands: `laravel <command>` or `cargo run -- <command>` (e.g. `route:list`, `migrate`)
- Lint/format Rust: `cargo clippy --all-targets` / `cargo fmt`
- Typecheck/build frontend: `npm run types:check` / `npm run build`

## Conventions

- Check the installed framework docs first. Never guess Laravel for Rust APIs from Laravel PHP or other Rust frameworks—use the `writing-laravel-rust-apps` skill to locate and read the exact Markdown docs for the installed `laravel-rust` version.
- Check sibling files before adding new code and match the application's existing patterns. Be disciplined about creating new folders—organize cleanly by domain, keep a model's factory and policy in the same file as the model, and group small sets of events or listeners together rather than splitting every type into its own file.
- Keep handlers lean and resource-oriented, using standard CRUD actions (`index`, `show`, `create`, `store`, `edit`, `update`, `destroy`). When an operation doesn't fit those verbs, create a focused sub-resource handler module rather than adding custom verb functions to an existing resource.
- Write expressive, direct, idiomatic Rust. Favor clear domain names, short cohesive functions, and shallow structure over layers of indirection (no speculative repositories or abstract wrappers). Use comments sparingly—only for a non-obvious *why*, never to narrate what the code does.
- View `.sao` theo bố cục script-first: `@await`/`@viewtype`/`@cache` trên cùng, rồi `<script setup lang="ts">` (import → `@vars`/`@props`/`@states` → hàm), rồi `<template>`, `<style>`. View chỉ có template thì không cần script.
- Keep tests straightforward and focused on app behavior. Write HTTP feature tests (`app.get`, `app.post`, etc.) with subsystem fakes (`queue::fake`, `mail::fake`, etc.), and test jobs, listeners, and scheduled logic directly in their own test files. Verify changes with real tests rather than throwaway scripts, and do not test framework behavior itself.

## Skills

Load the relevant skill under `.agents/skills/` when working on these areas:

- `writing-laravel-rust-apps` — Locating version-matched framework docs, application structure, resource handlers, action functions, and Rust style.
- `database-and-models` — Models, typed queries, relationships, forward-only migrations, schema builder, and factories.
- `validation-and-input` — Typed request bodies (`Valid<T>`), query structs (`Query<T>`), authorization hooks, and custom rules.
- `auth-and-authorization` — Session/request authentication, auth pages, `#[policy]` structs, and permission checks.
- `queues-and-workflows` — Queued jobs, durable workflows, events, listeners, and scheduled tasks.
- `testing-laravel-rust-apps` — Writing feature tests, database/factory/seeder setup, faking subsystems, and testing jobs and scheduled code directly.
