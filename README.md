# Eventify Lite - Fullstack Event Ticket Booking System

## Ringkasan

Eventify Lite adalah aplikasi fullstack sederhana untuk manajemen event dan pemesanan tiket.
Project ini dibuat untuk kebutuhan belajar dan implementasi alur dasar sistem ticketing:

- menampilkan daftar event
- melihat detail event
- booking tiket
- melihat daftar tiket
- membuat event baru

Dokumen requirement utama ada di:
- `frontend/SRS.md`

## Tujuan Project

1. Menjadi contoh sistem fullstack yang mudah dipahami pemula.
2. Menunjukkan integrasi React + Express + PostgreSQL.
3. Menyediakan alur CRUD event dan booking tiket dengan validasi backend.

## Arsitektur

```text
Frontend (React + Vite)
        |
        | HTTP (REST API)
        v
Backend (Node.js + Express)
        |
        | SQL Query
        v
PostgreSQL
```

## Analisa Struktur Folder

```text
Fullstack---Eventify-Lite-Simple-Event-Ticket-Booking-System/
├── Backend/
│   ├── src/
│   │   ├── app.js
│   │   ├── server.js
│   │   ├── db.js
│   │   ├── routes/
│   │   │   ├── events.js
│   │   │   └── tickets.js
│   │   └── sql/
│   │       └── schema.sql
│   ├── .env.example
│   ├── import_guide_pgsql.md
│   └── package.json
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── main.jsx
    │   ├── components/
    │   ├── pages/
    │   ├── routes/
    │   └── services/
    ├── .env.example
    ├── SRS.md
    └── package.json
```

### Fungsi Tiap Bagian Backend

- `Backend/src/server.js`
  - Entry point server, memanggil inisialisasi database dan menyalakan API.
- `Backend/src/app.js`
  - Setup middleware (`cors`, `express.json`) dan registrasi route API.
- `Backend/src/db.js`
  - Konfigurasi koneksi PostgreSQL dan auto-run schema saat startup.
- `Backend/src/sql/schema.sql`
  - Definisi tabel `events` dan `tickets`.
- `Backend/src/routes/events.js`
  - Endpoint event: list, detail, create, update, delete, stats.
- `Backend/src/routes/tickets.js`
  - Endpoint tiket: list/filter tiket dan booking tiket dengan validasi.

### Fungsi Tiap Bagian Frontend

- `frontend/src/App.jsx`
  - Layout utama aplikasi dan menu navigasi.
- `frontend/src/routes/AppRoutes.jsx`
  - Routing halaman aplikasi.
- `frontend/src/pages/`
  - Halaman utama (Event List, Event Detail, Ticket List, Create Event, NotFound).
- `frontend/src/components/`
  - Komponen reusable (card, form booking, form event, tabel tiket).
- `frontend/src/services/`
  - Layer request API ke backend via axios.

## Fitur Utama yang Berjalan

1. Event List
   - Menampilkan semua event.
   - Menampilkan statistik event paling banyak dan paling sedikit tiket terjual.
2. Event Detail
   - Menampilkan detail event, quota tersisa, dan jumlah tiket terjual.
3. Booking Ticket
   - User bisa booking tiket melalui form.
   - Validasi backend:
     - event harus ada
     - event belum lewat
     - quota mencukupi
4. Ticket List
   - Menampilkan semua tiket.
   - Dapat filter tiket berdasarkan event.
5. Create Event
   - Menambahkan event baru dari frontend.

## API Endpoint (Backend)

Base URL default: `http://localhost:5000`

### Event API

- `GET /events`
- `GET /events/stats`
- `GET /events/:id`
- `POST /events`
- `PUT /events/:id`
- `DELETE /events/:id`

### Ticket API

- `GET /tickets`
- `GET /tickets?eventId=<id>`
- `POST /tickets`

## Persiapan Sebelum Menjalankan

- Node.js 18+ (disarankan LTS terbaru)
- PostgreSQL aktif di local
- pgAdmin (opsional tapi sangat disarankan untuk pemula)

## Cara Menjalankan Project dari Repo (Step by Step)

### 1. Setup Database PostgreSQL

Ikuti panduan khusus pemula:
- `Backend/import_guide_pgsql.md`

Pastikan database `eventify_lite` sudah ada.

### 2. Setup dan Jalankan Backend

Masuk folder backend:

```bash
cd Backend
npm install
```

Buat file `.env` dari `.env.example`:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=YOUR_POSTGRES_PASSWORD
DB_NAME=eventify_lite
```

Jalankan backend:

```bash
npm run dev
```

Cek health API:
- `http://localhost:5000/health`

### 3. Setup dan Jalankan Frontend

Buka terminal baru, lalu:

```bash
cd frontend
npm install
```

Buat file `.env` dari `.env.example`:

```env
VITE_API_URL=http://localhost:5000
```

Jalankan frontend:

```bash
npm run dev
```

Buka URL Vite yang muncul di terminal (umumnya `http://localhost:5173`).

## Cara Build Production

### Frontend

```bash
cd frontend
npm run build
npm run preview
```

### Backend

```bash
cd Backend
npm start
```

## Alur Penggunaan Aplikasi (untuk user)

1. Buka menu **Event List**.
2. Klik salah satu event untuk membuka detail.
3. Isi form booking dan submit.
4. Buka menu **Ticket List** untuk melihat hasil booking.
5. Buka menu **Create Event** untuk membuat event baru.

## Troubleshooting Umum

### 1) `password authentication failed for user "postgres"`

- Password PostgreSQL di `.env` tidak sesuai.
- Solusi cepat: reset password role `postgres` di pgAdmin, lalu update `DB_PASSWORD`.

### 2) `database "eventify_lite" does not exist`

- Buat database `eventify_lite` dulu di pgAdmin.

### 3) Frontend tidak bisa hit API

- Pastikan backend sudah running di port 5000.
- Pastikan `VITE_API_URL` sesuai URL backend.

## Referensi Dokumen

- Requirement sistem: `frontend/SRS.md`
- Panduan backend: `Backend/README.md`
- Panduan import PostgreSQL: `Backend/import_guide_pgsql.md`

---

Project ini difokuskan untuk pembelajaran fullstack dasar: struktur modular, validasi backend, dan integrasi frontend-backend menggunakan REST API.
