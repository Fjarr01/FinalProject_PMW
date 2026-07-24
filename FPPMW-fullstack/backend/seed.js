/**
 * Script bantu (di luar langkah wajib Modul 9) untuk mengisi data awal
 * menu tukukopi ke API yang sedang berjalan di http://localhost:3000.
 *
 * Cara pakai:
 *   1. Pastikan XAMPP MySQL & server NestJS (npm run start:dev) sudah jalan.
 *   2. Jalankan: node seed.js
 */
const API_URL = 'http://localhost:3000/api/v1/products';

const products = [
  { name: 'Kopi Susu Tuku', price: 18000, description: 'Espresso bold dengan susu segar', category: 'Kopi Susu', stock: 20, image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&h=400&fit=crop' },
  { name: 'Kopi Aren', price: 20000, description: 'Gula aren asli Jawa', category: 'Kopi Susu', stock: 20, image: '/image/Kopi Aren.jpg' },
  { name: 'Cappuccino Cream', price: 22000, description: 'Foam susu micro-texture', category: 'Kopi Hitam', stock: 20, image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=500&h=400&fit=crop' },
  { name: 'Matcha Latte', price: 24000, description: 'Matcha Uji premium', category: 'Non Kopi', stock: 20, image: '/image/Matcha Latte.jpg' },
  { name: 'Americano Tuku', price: 15000, description: 'Arabika Gayo single origin', category: 'Kopi Hitam', stock: 20, image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?w=500&h=400&fit=crop' },
  { name: 'Caramel Macchiato', price: 26000, description: 'Homemade caramel drizzle', category: 'Kopi Susu', stock: 20, image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=500&h=400&fit=crop' },
  { name: 'Red Velvet Latte', price: 23000, description: 'Cream cheese foam', category: 'Non Kopi', stock: 20, image: '/image/Red velvet Latte.jpg' },
  { name: 'Espresso Tonic', price: 21000, description: 'Espresso + tonic premium', category: 'Kopi Hitam', stock: 20, image: '/image/Espresso Tonic.jpg' },
  { name: 'Chocolate Cream', price: 22000, description: 'Belgian dark chocolate', category: 'Non Kopi', stock: 20, image: '/image/Chocolate Cream.jpg' },
  { name: 'Pandan Latte', price: 25000, description: 'Syrup pandan homemade', category: 'Kopi Susu', stock: 20, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&h=400&fit=crop' },
  { name: 'Hazelnut Latte', price: 24000, description: 'Roasted hazelnut', category: 'Kopi Susu', stock: 20, image: '/image/Hazelnut Latte.jpg' },
  { name: 'Cold Brew Tuku', price: 19000, description: '12-hour steeped cold brew', category: 'Kopi Hitam', stock: 20, image: '/image/Cold Brew Tuku.jpg' },
];

async function seed() {
  for (const product of products) {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product),
      });
      const data = await res.json();
      if (res.ok) {
        console.log(`✅ Berhasil menambah: ${product.name}`);
      } else {
        console.log(`❌ Gagal menambah ${product.name}:`, data.message);
      }
    } catch (err) {
      console.error('❌ Tidak bisa terhubung ke API. Pastikan server sudah berjalan.', err.message);
      process.exit(1);
    }
  }
  console.log('Selesai seeding data produk.');
}

seed();
