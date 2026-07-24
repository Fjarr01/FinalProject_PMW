# nestjs-mysql-crud — REST API Products (Modul Praktikum 9)

REST API CRUD Product dibangun dengan **NestJS + MySQL (XAMPP) + TypeORM**, mengikuti langkah-langkah pada Modul Praktikum 9.

## Struktur

```
src/
├── products/
│   ├── dto/
│   │   ├── create-product.dto.ts
│   │   └── update-product.dto.ts
│   ├── entities/
│   │   └── product.entity.ts
│   ├── products.controller.ts
│   ├── products.service.ts
│   └── products.module.ts
├── app.module.ts
└── main.ts
```

## Entity `Product`

Sesuai modul (name, price, description, category, stock, isAvailable), ditambah 1 kolom **`image`** (opsional) agar bisa dipakai menampilkan foto menu di frontend tukukopi.

## Cara Menjalankan

### 1. Jalankan MySQL di XAMPP
- Buka XAMPP Control Panel → klik **Start** pada MySQL.
- Buka `http://localhost/phpmyadmin` → buat database baru bernama **`tukukopi_db`**.

### 2. Install dependency (sudah terpasang di folder ini, tinggal jalankan)
```bash
npm install
```
Paket yang dipakai (sesuai Langkah 2 Modul 9):
```bash
npm install --save @nestjs/typeorm typeorm mysql2
npm install class-validator class-transformer
npm install @nestjs/config
```
(`@nestjs/mapped-types` juga ditambahkan karena dipakai `PartialType` di `UpdateProductDto`.)

### 3. Cek file `.env`
File `.env` sudah dibuat dengan isi:
```
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=
DB_DATABASE=tukukopi_db
PORT=3000
```
Sesuaikan jika kredensial MySQL kamu berbeda.

### 4. Jalankan server
```bash
npm run start:dev
```
Karena `synchronize: true`, tabel `product` otomatis dibuat saat pertama kali running.

### 5. (Opsional) Isi data awal menu kopi
Setelah server jalan di `http://localhost:3000`, jalankan:
```bash
node seed.js
```
Ini akan menambahkan 12 menu kopi tukukopi via endpoint `POST /api/v1/products`.

## Endpoint

| Method | Endpoint                          | Deskripsi                       |
|--------|------------------------------------|----------------------------------|
| POST   | /api/v1/products                  | Tambah produk (dengan validasi) |
| GET    | /api/v1/products                  | Semua produk                    |
| GET    | /api/v1/products?search=keyword   | Cari produk (name/description)  |
| GET    | /api/v1/products?category=Kopi Susu | Filter berdasarkan kategori    |
| GET    | /api/v1/products/:id              | Detail produk                   |
| PUT    | /api/v1/products/:id              | Update produk                   |
| DELETE | /api/v1/products/:id              | Hapus produk                    |

## CORS

`main.ts` sudah dikonfigurasi (Modul 10) untuk mengizinkan origin frontend Vite:
`http://localhost:5173` dan `http://localhost:5174`.
