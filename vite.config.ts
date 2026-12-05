import fs from 'node:fs';
import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import laravel from 'laravel-vite-plugin';
import { defineConfig, lazyPlugins } from 'vite-plus';

// `.saola-admin` là symlink do scripts/link-admin.sh tạo (npm chạy nó trước dev/build/types:check).
const adminDir = path.resolve(import.meta.dirname, '.saola-admin/resources/saola/admin');
const adminReal = fs.realpathSync(adminDir);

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
            // Nguồn TS/CSS của khu quản trị nằm trong gói saola-admin (không chép vào project); view biên dịch bởi scripts/build-sao.sh.
            // Một runtime client duy nhất: file của gói (ngoài project) phải nhận cùng bản với project.
            '@saolabs/client': path.resolve(import.meta.dirname, 'node_modules/@saolabs/client'),
            '@sao/admin': adminDir,
            '@admin': adminDir,
            '@sao': path.resolve(import.meta.dirname, 'resources/saola'),
            '@app': path.resolve(import.meta.dirname, 'resources/saola/app'),
            '@web': path.resolve(import.meta.dirname, 'resources/saola/web'),
        },
    },
    plugins: lazyPlugins(() => [
        laravel({
            input: ['resources/saola/assets/css/app.css', 'resources/js/app.ts'],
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
        fs: { allow: [import.meta.dirname, adminReal] },
        watch: { ignored: ['**/storage/**', '**/target/**'] },
    },
});
