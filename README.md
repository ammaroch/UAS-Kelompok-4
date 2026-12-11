<picture>
  <source width="100%" srcset="https://via.placeholder.com/1200x300/1e1e1e/ffffff?text=SISTEM+KASIR+TOKO+PAKAIAN" media="(prefers-color-scheme: dark)" />
  <source width="100%" srcset="https://via.placeholder.com/1200x300/f0f0f0/000000?text=SISTEM+KASIR+TOKO+PAKAIAN" media="(prefers-color-scheme: light)" />
  <img width="100%" src="https://via.placeholder.com/1200x300/f0f0f0/000000?text=SISTEM+KASIR+TOKO+PAKAIAN" alt="Banner Sistem Kasir Toko Pakaian" />
</picture>

<h1 align="center">Sistem Kasir Toko Pakaian (Kelompok 4)</h1>

<p align="center">
  <b>Solusi manajemen inventaris dan transaksi kasir berbasis Command Line Interface (CLI).</b><br />
  Dibangun dengan TypeScript, dirancang untuk mempermudah operasional toko pakaian dengan fitur CRUD, pencarian, dan sistem diskon otomatis.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Status-Selesai-brightgreen?style=for-the-badge" alt="Status" />
</p>

---

## 📖 Tentang Proyek

Proyek ini merupakan tugas akhir (UAS) untuk mata kuliah Pemrograman Lanjut. **Sistem Kasir Toko Pakaian** adalah aplikasi berbasis terminal yang mensimulasikan proses bisnis toko pakaian. Aplikasi ini memungkinkan pengguna untuk mengelola stok produk (baju, celana, jaket, dll) serta melakukan transaksi pembelian layaknya kasir sungguhan.

Aplikasi ini dibangun menggunakan **TypeScript** dan berjalan di atas **Node.js**, memanfaatkan library `readline-sync` untuk interaksi input-output di terminal. Data disimpan dalam memori (Array of Objects) sehingga aplikasi ringan dan mudah dijalankan tanpa perlu konfigurasi database eksternal.

---

## 👥 Anggota Kelompok & Kontribusi

Berikut adalah tim pengembang yang terlibat dalam proyek ini beserta pembagian tugasnya:

| Nama | NIM | Username GitHub | Kontribusi |
| :--- | :--- | :--- | :--- |
| **Achmad Mu'ammar Kadafi Rochim** | 263140701111070 | [@ammarroch](https://github.com/ammarroch) | Setup repo, Struktur Data, Menu Utama, Fitur Create & Validasi, Laporan (Latar Belakang Masalah, Data Input) |
| **Daffa Prayoga** | 263140701111072 | [@daffa1427-collab](https://github.com/daffa1427-collab) | Fitur Read, Fitur Update, Flowchart, Laporan (Dekomposisi Masalah, Data Output) |
| **Fa Mozza Sukoco** | 263140701111067 | [@chimozz](https://github.com/chimozz) | Fitur Delete, Fitur Search, Integrasi Operator & README, Laporan (Pengguna Sistem, Entitas Data & Properti) |

---

## ✨ Fitur Utama

| | |
|---|---|
| 📝 **Create (Tambah Produk)** | Menambahkan produk baru ke dalam sistem dengan validasi ID unik dan input angka yang aman. |
| 📋 **Read (Lihat Produk)** | Menampilkan daftar produk dalam format tabel yang rapi (menggunakan *padding* string) beserta detail spesifik produk. |
| ✏️ **Update (Ubah Produk)** | Mengubah informasi produk (Nama, Kategori, Ukuran, Harga, Stok, Status) dengan opsi "Tekan Enter untuk melewati". |
| 🗑️ **Delete (Hapus Produk)** | Menghapus produk dari daftar berdasarkan ID dengan konfirmasi keamanan (iya/tidak). |
| 🔍 **Search (Cari Produk)** | Mencari produk berdasarkan kata kunci Nama atau Kategori. |
| 🛒 **Transaksi Kasir** | Simulasi pembelian multi-item, pengurangan stok otomatis, perhitungan total, diskon berjenjang, dan kembalian. |

---

## 🚀 Panduan Instalasi & Menjalankan

Ikuti langkah-langkah di bawah ini untuk menjalankan aplikasi di komputer Anda.

### Prasyarat
Pastikan Anda sudah menginstal **Node.js** (versi 16 atau lebih baru) dan **Git** di komputer Anda.

### 1. Clone Repositori
```bash
git clone https://github.com/ammarroch/UAS_KELAS_KELOMPOK-04_NIM.git
cd UAS_KELAS_KELOMPOK-04_NIM
