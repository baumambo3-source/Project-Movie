# Cinema Jayakarta - Aplikasi Manajemen Film

Aplikasi web Next.js untuk mengelola data film dengan fitur CRUD (Create, Read, Update, Delete), menampilkan detail film, dan dilengkapi dengan Bootstrap untuk tampilan responsif.

## 🎬 Fitur

- ✅ **Tampilkan Daftar Film** - Lihat semua film yang tersedia dalam grid responsif
- ✅ **Cari Film** - Cari film berdasarkan judul
- ✅ **Lihat Detail Film** - Tampilkan detail lengkap dan sinopsis film
- ✅ **Tambah Film Baru** - Form untuk menambahkan film baru ke database
- ✅ **Edit Film** - Ubah informasi film yang sudah ada
- ✅ **Hapus Film** - Hapus film dari database
- ✅ **Desain Responsif** - Menggunakan Bootstrap 5 untuk tampilan yang menarik di semua perangkat

## 🛠️ Teknologi yang Digunakan

- **Next.js 16** - React framework untuk production
- **React 19** - UI library
- **Bootstrap 5** - CSS framework responsif
- **Node.js** - JavaScript runtime

## 📋 Syarat Sistem

- Node.js v16 atau lebih tinggi
- npm atau yarn
- Backend API berjalan di `http://localhost:3000`

## 🚀 Cara Menjalankan

### 1. Instalasi Dependencies
```bash
npm install
```

### 2. Konfigurasi API URL
Pastikan file `.env.local` sudah ada dengan konfigurasi:
```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Ubah URL sesuai dengan backend API Anda jika berbeda.

### 3. Jalankan Development Server
```bash
npm run dev
```

Server akan berjalan di `http://localhost:3000` (jika port 3000 tersedia) atau port berikutnya yang tersedia.

### 4. Build untuk Production
```bash
npm run build
npm start
```

## 📂 Struktur Project

```
frontend-movie/
├── app/
│   ├── components/          # React components
│   │   ├── Navbar.js       # Navigation bar
│   │   └── MovieCard.js    # Card komponen untuk film
│   ├── lib/
│   │   └── apiService.js   # API service untuk backend
│   ├── detail/[id]/
│   │   └── page.js         # Halaman detail film
│   ├── add/
│   │   └── page.js         # Halaman tambah film
│   ├── edit/[id]/
│   │   └── page.js         # Halaman edit film
│   ├── page.js             # Halaman utama (list film)
│   ├── layout.js           # Root layout dengan Bootstrap
│   └── globals.css         # Global styles
├── public/                  # Static files
├── .env.local              # Environment variables
├── package.json            # Dependencies
└── README.md               # File ini
```

## 🔗 API Endpoints

Aplikasi ini mengintegrasikan dengan API lokal dengan endpoint berikut:

- `GET /movies` - Dapatkan semua film
- `GET /movies/:id` - Dapatkan detail film berdasarkan ID
- `POST /movies` - Tambah film baru
- `PUT /movies/:id` - Update film
- `DELETE /movies/:id` - Hapus film

## 📝 Format Data Film

```json
{
  "id_film": "1",
  "judul": "Nama Film",
  "tahun_rilis": "2024",
  "sutradara": "Nama Sutradara",
  "sinopsis": "Deskripsi singkat film",
  "rating": "8.5",
  "bahasa": "Indonesia",
  "cover": "https://url-ke-poster.jpg"
}
```

## 🎨 Fitur UI/UX

- **Navbar** - Navigation bar dengan logo dan tombol tambah film
- **Search/Filter** - Cari film berdasarkan judul
- **Card Design** - Tampilan film dalam bentuk card dengan hover effect
- **Responsive Grid** - Layout yang responsif untuk mobile, tablet, dan desktop
- **Loading State** - Indicator loading saat data sedang dimuat
- **Error Handling** - Tampilan pesan error jika terjadi kesalahan

## 🔧 Troubleshooting

### Error: "Failed to fetch movies"
- Pastikan backend API berjalan di `http://localhost:3000`
- Cek konfigurasi `NEXT_PUBLIC_API_URL` di `.env.local`
- Pastikan CORS diizinkan di backend

### Port 3000 Sudah Digunakan
- Next.js otomatis menggunakan port berikutnya (3001, 3002, dst)
- Atau gunakan parameter: `npm run dev -- -p 3001`

## 📚 Referensi

- [Next.js Documentation](https://nextjs.org/docs)
- [Bootstrap Documentation](https://getbootstrap.com/docs)
- [React Documentation](https://react.dev)

## 💡 Tips

- Gunakan browser DevTools untuk debugging
- Check console untuk error messages
- Pastikan koneksi ke backend stabil

---

**Dibuat untuk mata kuliah Perancangan & Pemrograman Web**

