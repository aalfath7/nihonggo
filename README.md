# Nihonggo Apps

Nihonggo Apps adalah platform pembelajaran bahasa Jepang interaktif yang mencakup materi Hiragana, Katakana, Kanji, kosakata, latihan, progres belajar, gamifikasi, dan administrasi konten.

## Teknologi

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS
- Drizzle ORM
- Cloudflare D1
- Cloudflare Wrangler

## Struktur Utama

```text
src/
├── app/          # Route dan halaman Next.js
├── components/   # Komponen UI dan fitur antarmuka
├── features/     # Modul fitur aplikasi
├── lib/          # Database, autentikasi, dan utilitas
└── types/        # Tipe data bersama

drizzle/
└── schema.ts     # Skema database D1
```

## Menjalankan Secara Lokal

Install dependensi:

```bash
npm install
```

Jalankan server pengembangan:

```bash
npm run dev
```

Buka `http://localhost:3000`.

## Skrip

```bash
npm run dev          # Menjalankan mode pengembangan
npm run build        # Membuat build produksi
npm run start        # Menjalankan build produksi
npm run lint         # Menjalankan ESLint
npm run db:generate  # Membuat migrasi Drizzle
npm run db:migrate   # Menerapkan migrasi ke Cloudflare D1
npm run db:studio    # Membuka Drizzle Studio
```

## Konfigurasi Cloudflare D1

Salin `.env.example` menjadi `.env.local`, lalu isi kredensial Cloudflare:

```text
CLOUDFLARE_ACCOUNT_ID=
CLOUDFLARE_DATABASE_ID=
CLOUDFLARE_D1_TOKEN=
```

Perbarui database ID pada `wrangler.jsonc` sebelum menerapkan aplikasi ke Cloudflare.
