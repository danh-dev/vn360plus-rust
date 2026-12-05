import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import laravel from 'laravel-vite-plugin';
import { defineConfig, lazyPlugins } from 'vite-plus';

export default defineConfig({
    lint: {
        ignorePatterns: ['public/**', 'bootstrap/ssr/**', 'storage/**', 'target/**'],
        options: { denyWarnings: true, typeAware: true, typeCheck: true },
    },
    fmt: {
        printWidth: 120,
        tabWidth: 4,
        singleQuote: true,
        ignorePatterns: ['**/*.md', 'resources/views/**'],
    },
    resolve: {
        alias: {
            // Quy ước Saola: '@' / '@sao/_app' = lớp hệ thống dùng chung (_app), '@<context>' = từng context (app, web, admin…).
            '@': path.resolve(import.meta.dirname, 'resources/saola/_app'),
            '@sao': path.resolve(import.meta.dirname, 'resources/saola'),
            '@app': path.resolve(import.meta.dirname, 'resources/saola/app'),
            '@web': path.resolve(import.meta.dirname, 'resources/saola/web'),
            '@admin': path.resolve(import.meta.dirname, 'resources/saola/admin'),
        },
    },
    plugins: lazyPlugins(() => [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.ts'],
            refresh: ['resources/views/**'],
            detectTls: false,
        }),
        tailwindcss(),
    ]),
    build: {
        rollupOptions: {
            preserveEntrySignatures: 'exports-only',
        },
    },
    server: {
        host: 'localhost',
        watch: { ignored: ['**/storage/**', '**/target/**'] },
    },
});
