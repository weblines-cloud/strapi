# Strapi starter

[![Deploy on Weblines](https://img.shields.io/badge/Deploy%20on-Weblines-25e07a?style=for-the-badge)](https://console.weblines.ir/deploy?repo=https://github.com/weblines-cloud/strapi)

A Strapi 5 headless CMS with an example `Article` collection, ready to deploy on [Weblines Cloud](https://weblines.ir).

- Listens on `0.0.0.0` and the `PORT` env var (default `3000`, not Strapi's usual `1337`).
- Health check path: `/_health` (204, no body).
- Database from `DATABASE_URL` (`postgres://` or `mysql://`), set for you when you link a Weblines database. Without it: SQLite in `.tmp/`, recreated on every deploy.
- Published articles are readable without a token: `GET /api/articles` (`src/index.ts` grants it on start).
- Trusts the platform's HTTPS proxy (`proxy.koa`), so the admin login cookie is marked `Secure` (without it, login still works but the cookie isn't `Secure`).
- Builds from the `Dockerfile` in this repo; runs as the `node` user. Telemetry and update checks are off.

## Required variables

Set all six in the console before real use. Missing ones get random values on every start (with a warning), which logs everyone out and breaks API tokens after each restart.

| Variable | Generate with |
| --- | --- |
| `APP_KEYS` | two values, comma-separated |
| `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `ENCRYPTION_KEY` | one value each |

```bash
node -e "console.log(require('crypto').randomBytes(24).toString('base64'))"
```

Optional: `PUBLIC_URL` (e.g. `https://cms.example.ir`), `DATABASE_POOL_MAX` (default `5`).

## Notes

- **Uploads** go to `public/uploads`, which is replaced on every deploy. Mount a Weblines Volume at `/app/public/uploads`, or use an S3 upload provider (MinIO works).
- **Content types** are code (`src/api/*/content-types`): create them in the admin panel locally (`npm run develop`), commit, and deploy. In production the Content-Type Builder is read-only.
- **Build memory:** in our test the admin panel build was killed at a 2 GB memory limit and finished at 3 GB.

## Run locally

```bash
cp .env.example .env   # then replace the placeholder secrets
npm install
npm run develop
```

---

<div dir="rtl">

## قالب Strapi

قالب آماده‌ی Strapi 5 (CMS بدون رابط، headless) با یک نوع محتوای نمونه‌ی `Article`، برای دیپلوی روی [ابر وب‌لاینز](https://weblines.ir).

- روی پورت متغیر `PORT` گوش می‌دهد (پیش‌فرض `3000`، نه `1337` ِ همیشگی Strapi).
- مسیر بررسی سلامت `/_health` است.
- دیتابیس از `DATABASE_URL` خوانده می‌شود که بعد از لینک PostgreSQL یا MySQL خودکار گذاشته می‌شود.
- شش متغیر محرمانه‌ی بالا را در کنسول بگذارید. بدون آن‌ها با هر ری‌استارت همه از پنل ادمین بیرون می‌افتند.
- فایل‌های آپلودی در `public/uploads` با هر دیپلوی پاک می‌شوند. یک Volume روی `/app/public/uploads` وصل کنید.

### دیپلوی

روی دکمه‌ی **Deploy on Weblines** بزنید، یا در کنسول: **سرویس جدید ← اپلیکیشن ← گیت**، آدرس `https://github.com/weblines-cloud/strapi` را بدهید و پورت را `3000` بگذارید.

</div>
