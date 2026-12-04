# Discord Webhook API Host

API sederhana berbasis Node.js untuk mengirim pesan format Embed ke Discord Webhook, siap di-deploy ke Vercel melalui GitHub.

## Cara Penggunaan Endpoint

Kirim HTTP `POST` request ke `https://domain-anda.vercel.app/api/webhook` dengan header `Content-Type: application/json`:

```json
{
  "title": "Status Server",
  "description": "Semua sistem berjalan normal.",
  "color": 3066993
}
