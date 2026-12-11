"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readlineSync = __importStar(require("readline-sync"));
// Array of object (Seed Data 5 Produk)
let daftarProduk = [
    { id: 'P01', nama: 'Kemeja Batik Jogja', kategori: 'Atasan', ukuran: 'L', harga: 185000, stok: 15, tersedia: true },
    { id: 'P02', nama: 'Celana Jeans Nevada', kategori: 'Bawahan', ukuran: 'XL', harga: 350000, stok: 8, tersedia: true },
    { id: 'P03', nama: 'Jaket Uniqlo', kategori: 'Atasan', ukuran: 'M', harga: 475000, stok: 5, tersedia: false },
    { id: 'P04', nama: 'Kaos Polos Cotton', kategori: 'Atasan', ukuran: 'M', harga: 75000, stok: 20, tersedia: true },
    { id: 'P05', nama: 'Rok Plisket', kategori: 'Bawahan', ukuran: 'S', harga: 125000, stok: 12, tersedia: true },
];
let isRunning = true;
const NAMA_TOKO = 'TOKO PAKAIAN KELOMPOK 4';
// ==========================================
// 2. FUNGSI BANTU
// ==========================================
function cariProduk(id) {
    return daftarProduk.find((p) => p.id.toLowerCase() === id.toLowerCase());
}
function tanyaAngka(prompt) {
    while (true) {
        const input = readlineSync.question(prompt).trim();
        const angka = Number(input);
        if (input !== '' && !isNaN(angka) && angka >= 0 && Number.isInteger(angka)) {
            return angka;
        }
        console.log('  [!] Harus berupa angka bulat (tidak negatif).');
    }
}
// FUNGSI CETAK TABEL AGAR RAPI (LURUS)
function cetakBarisProduk(no, p) {
    const status = p.tersedia ? 'Tersedia' : 'Tidak Tersedia';
    const noStr = String(no).padEnd(2, ' ');
    const idStr = p.id.padEnd(5, ' ');
    const namaStr = p.nama.padEnd(22, ' ');
    const katStr = p.kategori.padEnd(10, ' ');
    const ukrStr = p.ukuran.padEnd(4, ' ');
    const hrgStr = ('Rp' + p.harga.toString()).padStart(9, ' ');
    const stokStr = String(p.stok).padEnd(4, ' ');
    console.log(`${noStr}. [${idStr}] ${namaStr} | ${katStr} | ${ukrStr} | ${hrgStr} | Stok: ${stokStr} | ${status}`);
}
// ==========================================
// 3. FITUR CREATE
// ==========================================
function fungsiCreate() {
    console.log('\n--- TAMBAH PRODUK ---');
    const id = readlineSync.question('ID Produk   : ').trim();
    if (id === '') {
        console.log('  [!] ID tidak boleh kosong.');
        return;
    }
    if (cariProduk(id) !== undefined) {
        console.log('  [!] ID sudah dipakai.');
        return;
    }
    const nama = readlineSync.question('Nama Produk : ').trim();
    if (nama === '') {
        console.log('  [!] Nama tidak boleh kosong.');
        return;
    }
    const kategori = readlineSync.question('Kategori    : ').trim();
    const ukuran = readlineSync.question('Ukuran      : ').trim();
    const harga = tanyaAngka('Harga (Rp)  : ');
    const stok = tanyaAngka('Stok        : ');
    const jawabTersedia = readlineSync.question('Tersedia? (iya/tidak): ').trim().toLowerCase();
    const tersedia = (jawabTersedia === 'iya');
    daftarProduk.push({ id, nama, kategori, ukuran, harga, stok, tersedia });
    console.log('  [✓] Produk berhasil ditambahkan!');
}
// ==========================================
// 4. FITUR READ
// ==========================================
function fungsiRead() {
    console.log('\n--- DAFTAR PRODUK ---');
    if (daftarProduk.length === 0) {
        console.log('  [!] Data produk kosong.');
        return;
    }
    daftarProduk.forEach((p, index) => {
        cetakBarisProduk(index + 1, p);
    });
    const lihatDetail = readlineSync.question('\nLihat detail ID? (iya/tidak): ').trim().toLowerCase();
    if (lihatDetail === 'iya') {
        const id = readlineSync.question('Masukkan ID: ').trim();
        const produk = cariProduk(id);
        if (produk) {
            console.log(`\nDetail: ${produk.nama} | Harga: Rp${produk.harga} | Stok: ${produk.stok}`);
        }
        else {
            console.log('  [!] ID tidak ditemukan.');
        }
    }
}
// ==========================================
// 5. FITUR UPDATE (DIPERBARUI LENGKAP)
// ==========================================
function fungsiUpdate() {
    console.log('\n--- UBAH PRODUK ---');
    const id = readlineSync.question('ID yang diubah: ').trim();
    const produk = cariProduk(id);
    if (!produk) {
        console.log('  [!] ID tidak ditemukan.');
        return;
    }
    console.log('(Tekan Enter jika tidak ingin mengubah)');
    const namaBaru = readlineSync.question('Nama baru       : ').trim();
    if (namaBaru !== '')
        produk.nama = namaBaru;
    const kategoriBaru = readlineSync.question('Kategori baru   : ').trim();
    if (kategoriBaru !== '')
        produk.kategori = kategoriBaru;
    const ukuranBaru = readlineSync.question('Ukuran baru     : ').trim();
    if (ukuranBaru !== '')
        produk.ukuran = ukuranBaru;
    const hargaBaru = readlineSync.question('Harga baru      : ').trim();
    if (hargaBaru !== '') {
        const h = Number(hargaBaru);
        if (!isNaN(h) && h >= 0)
            produk.harga = h;
        else
            console.log('  [!] Harga tidak valid, dilewati.');
    }
    const stokBaru = readlineSync.question('Stok baru       : ').trim();
    if (stokBaru !== '') {
        const s = Number(stokBaru);
        if (!isNaN(s) && s >= 0)
            produk.stok = s;
        else
            console.log('  [!] Stok tidak valid, dilewati.');
    }
    const tersediaBaru = readlineSync.question('Tersedia? (iya/tidak): ').trim().toLowerCase();
    if (tersediaBaru === 'iya') {
        produk.tersedia = true;
    }
    else if (tersediaBaru === 'tidak') {
        produk.tersedia = false;
    }
    console.log('  [✓] Data berhasil diubah!');
}
// ==========================================
// 6. FITUR DELETE
// ==========================================
function fungsiDelete() {
    console.log('\n--- HAPUS PRODUK ---');
    const id = readlineSync.question('ID yang dihapus: ').trim();
    const index = daftarProduk.findIndex((p) => p.id.toLowerCase() === id.toLowerCase());
    if (index === -1) {
        console.log('  [!] ID tidak ditemukan.');
        return;
    }
    const konfirmasi = readlineSync.question(`Yakin hapus ${daftarProduk[index].nama}? (iya/tidak): `).trim().toLowerCase();
    if (konfirmasi === 'iya') {
        daftarProduk.splice(index, 1);
        console.log('  [✓] Produk berhasil dihapus!');
    }
    else {
        console.log('  [x] Batal menghapus.');
    }
}
// ==========================================
// 7. FITUR SEARCH
// ==========================================
function fungsiSearch() {
    console.log('\n--- CARI PRODUK ---');
    const keyword = readlineSync.question('Kata kunci (nama/kategori): ').trim().toLowerCase();
    if (keyword === '') {
        console.log('  [!] Kata kunci kosong.');
        return;
    }
    const hasil = daftarProduk.filter((p) => p.nama.toLowerCase().includes(keyword) ||
        p.kategori.toLowerCase().includes(keyword));
    if (hasil.length === 0) {
        console.log('  [!] Produk tidak ditemukan.');
        return;
    }
    console.log(`Ditemukan ${hasil.length} produk:`);
    let no = 1;
    for (const p of hasil) {
        cetakBarisProduk(no, p);
        no++;
    }
}
// ==========================================
// 8. FITUR TRANSAKSI KASIR (TANPA MEMBERMAP)
// ==========================================
function fungsiTransaksi() {
    console.log('\n--- TRANSAKSI KASIR ---');
    let totalBelanja = 0;
    const strukBelanja = [];
    while (true) {
        const id = readlineSync.question('ID Produk (Enter untuk selesai): ').trim();
        if (id === '')
            break;
        const produk = cariProduk(id);
        if (!produk) {
            console.log('  [!] ID tidak ditemukan.');
            continue;
        }
        if (!produk.tersedia) {
            console.log('  [!] Produk tidak tersedia.');
            continue;
        }
        const jumlah = tanyaAngka('Jumlah beli: ');
        if (jumlah === 0 || jumlah > produk.stok) {
            console.log(`  [!] Jumlah tidak valid / stok tidak cukup (sisa ${produk.stok}).`);
            continue;
        }
        const subtotal = produk.harga * jumlah;
        totalBelanja += subtotal;
        produk.stok -= jumlah;
        strukBelanja.push(`- ${produk.nama} x${jumlah} = Rp${subtotal}`);
        console.log(`  [✓] ${produk.nama} masuk keranjang.`);
    }
    if (totalBelanja === 0) {
        console.log('  [x] Tidak ada barang yang dibeli.');
        return;
    }
    console.log('\n--- RINGKASAN ---');
    strukBelanja.forEach((baris) => console.log(baris));
    console.log(`Total Belanja: Rp${totalBelanja}`);
    // Nama pelanggan tetap ditanyakan (opsional)
    const namaPelanggan = readlineSync.question('\nNama Pelanggan: ').trim();
    // Input member diganti menjadi iya/tidak (Sederhana, tanpa simpan ke Map)
    let isMember = false;
    while (true) {
        const statusMember = readlineSync.question('Apakah Member? (iya/tidak): ').trim().toLowerCase();
        if (statusMember === 'iya') {
            isMember = true;
            break;
        }
        if (statusMember === 'tidak') {
            isMember = false;
            break;
        }
        console.log('  [!] Ketik "iya" atau "tidak".');
    }
    // Hitung Diskon Berdasarkan Total Belanja
    let persenDiskon = 0;
    if (totalBelanja >= 500000)
        persenDiskon = 10;
    else if (totalBelanja >= 250000)
        persenDiskon = 5;
    // Tambahan Diskon Jika Member
    if (isMember === true) {
        persenDiskon += 5;
        console.log(`(Dapat tambahan diskon member 5%)`);
    }
    const potongan = (totalBelanja * persenDiskon) / 100;
    const totalAkhir = totalBelanja - potongan;
    console.log(`Diskon: ${persenDiskon}% (-Rp${potongan})`);
    console.log(`Total Akhir: Rp${totalAkhir}`);
    let uangBayar = tanyaAngka('Uang Bayar (Rp): ');
    while (uangBayar < totalAkhir) {
        console.log('  [!] Uang kurang.');
        uangBayar = tanyaAngka('Uang Bayar (Rp): ');
    }
    const kembalian = uangBayar - totalAkhir;
    console.log(`\nKembalian: Rp${kembalian}`);
    console.log('[✓] Transaksi Berhasil!');
}
// ==========================================
// 9. MENU UTAMA
// ==========================================
function main() {
    while (isRunning) {
        console.log('\n===================================');
        console.log(`   ${NAMA_TOKO}`);
        console.log('===================================');
        console.log('1. Tambah Produk (Create)');
        console.log('2. Lihat Produk  (Read)');
        console.log('3. Ubah Produk   (Update)');
        console.log('4. Hapus Produk  (Delete)');
        console.log('5. Cari Produk   (Search)');
        console.log('6. Transaksi Kasir');
        console.log('7. Keluar');
        const pilihan = readlineSync.question('Pilih Menu (1-7): ').trim();
        switch (pilihan) {
            case '1':
                fungsiCreate();
                break;
            case '2':
                fungsiRead();
                break;
            case '3':
                fungsiUpdate();
                break;
            case '4':
                fungsiDelete();
                break;
            case '5':
                fungsiSearch();
                break;
            case '6':
                fungsiTransaksi();
                break;
            case '7':
                isRunning = false;
                console.log('Program selesai. Terima kasih!');
                break;
            default:
                console.log('  [!] Pilihan tidak valid. Masukkan angka 1-7.');
        }
    }
}
// Jalankan program
main();
//# sourceMappingURL=index.js.map