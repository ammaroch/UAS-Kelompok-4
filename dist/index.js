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
// === 3 PRODUK LOKAL YANG SUDAH DITAMBAHKAN ===
let daftarProduk = [
    {
        id: 'P01',
        nama: 'Kemeja Batik Solo',
        kategori: 'Atasan',
        ukuran: 'L',
        harga: 185000,
        stok: 15,
        tersedia: true,
    },
    {
        id: 'P02',
        nama: "Celana Jeans Levi's",
        kategori: 'Bawahan',
        ukuran: '32',
        harga: 350000,
        stok: 8,
        tersedia: true,
    },
    {
        id: 'P03',
        nama: 'Jaket Kulit Garut',
        kategori: 'Outerwear',
        ukuran: 'M',
        harga: 475000,
        stok: 5,
        tersedia: false,
    },
];
let isRunning = true;
const NAMA_TOKO = 'TOKO PAKAIAN KELOMPOK 4';
// === FUNGSI BANTU ===
function cariProdukById(id) {
    return daftarProduk.find((p) => p.id.toLowerCase() === id.toLowerCase());
}
// Validasi input boolean yang konsisten
function tanyaBoolean(prompt) {
    while (true) {
        const ans = readlineSync.question(prompt).trim().toLowerCase();
        if (ans === 'iya' || ans === 'ya')
            return true;
        if (ans === 'tidak' || ans === 'no')
            return false;
        console.log('  Masukkan "iya" atau "tidak".');
    }
}
// Validasi angka bulat >= 0
function tanyaAngkaBulat(prompt) {
    while (true) {
        const input = readlineSync.question(prompt).trim();
        const n = Number(input);
        if (input === '' || isNaN(n) || n < 0 || !Number.isInteger(n)) {
            console.log('  Harus angka bulat dan tidak negatif.');
            continue;
        }
        return n;
    }
}
// === TAMPILAN MENU ===
function tampilkanMenu() {
    console.log('=============================================');
    console.log(`     MENU UTAMA APLIKASI ${NAMA_TOKO}`);
    console.log('=============================================');
    console.log('1. Create  (Tambah Data)');
    console.log('2. Read    (Lihat Data)');
    console.log('3. Update  (Ubah Data)');
    console.log('4. Delete  (Hapus Data)');
    console.log('5. Search  (Cari Data)');
    console.log('6. Transaksi Kasir');
    console.log('7. Keluar');
    console.log('=============================================');
}
// === CREATE ===
function fungsiCreate() {
    console.log('\n=== TAMBAH PRODUK BARU ===');
    const id = readlineSync.question('ID Produk     : ').trim();
    if (id === '') {
        console.log('  ID tidak boleh kosong.');
        return;
    }
    if (cariProdukById(id) !== undefined) {
        console.log('  ID sudah terdaftar.');
        return;
    }
    const nama = readlineSync.question('Nama Produk   : ').trim();
    if (nama === '') {
        console.log('  Nama tidak boleh kosong.');
        return;
    }
    const kategori = readlineSync.question('Kategori      : ').trim();
    if (kategori === '') {
        console.log('  Kategori tidak boleh kosong.');
        return;
    }
    const ukuran = readlineSync.question('Ukuran        : ').trim();
    if (ukuran === '') {
        console.log('  Ukuran tidak boleh kosong.');
        return;
    }
    const harga = tanyaAngkaBulat('Harga (Rp)    : ');
    const stok = tanyaAngkaBulat('Stok          : ');
    const tersedia = tanyaBoolean('Tersedia? (iya/tidak): ');
    daftarProduk.push({ id, nama, kategori, ukuran, harga, stok, tersedia });
    console.log('  Data berhasil ditambahkan!');
}
// === READ ===
function fungsiRead() {
    console.log('\n=== DAFTAR PRODUK ===');
    if (daftarProduk.length === 0) {
        console.log('  Data produk masih kosong.');
        return;
    }
    daftarProduk.forEach((p, i) => {
        console.log(`${i + 1}. [${p.id}] ${p.nama} | ${p.kategori} | ${p.ukuran} | ` +
            `Rp${p.harga.toLocaleString('id-ID')} | Stok: ${p.stok} | ` +
            `${p.tersedia ? 'Tersedia' : 'Tidak'}`);
    });
    const mauDetail = readlineSync.question('\nLihat detail berdasarkan ID? (iya/tidak): ').trim().toLowerCase();
    if (mauDetail !== 'iya' && mauDetail !== 'ya') {
        console.log('  (Tidak menampilkan detail)');
        return;
    }
    const id = readlineSync.question('Masukkan ID produk: ').trim();
    const produk = cariProdukById(id);
    if (!produk) {
        console.log('  ID tidak ditemukan.');
        return;
    }
    console.log('--- DETAIL PRODUK ---');
    console.log(`ID        : ${produk.id}`);
    console.log(`Nama      : ${produk.nama}`);
    console.log(`Kategori  : ${produk.kategori}`);
    console.log(`Ukuran    : ${produk.ukuran}`);
    console.log(`Harga     : Rp${produk.harga.toLocaleString('id-ID')}`);
    console.log(`Stok      : ${produk.stok}`);
    console.log(`Tersedia  : ${produk.tersedia ? 'Ya' : 'Tidak'}`);
}
// === UPDATE ===
function fungsiUpdate() {
    console.log('\n=== UBAH PRODUK ===');
    // Tampilkan daftar ID yang tersedia (ringkas)
    if (daftarProduk.length === 0) {
        console.log('  Belum ada produk untuk diubah.');
        return;
    }
    console.log('Daftar ID yang tersedia:');
    daftarProduk.forEach((p) => {
        console.log(`  - [${p.id}] ${p.nama}`);
    });
    console.log('');
    const id = readlineSync.question('Masukkan ID produk yang diubah: ').trim();
    const produk = cariProdukById(id);
    if (!produk) {
        console.log('  ID tidak ditemukan.');
        return;
    }
    console.log(`Data lama: ${produk.nama} | Rp${produk.harga} | Stok ${produk.stok}`);
    console.log('(Tekan Enter untuk melewati kolom)');
    const namaBaru = readlineSync.question('Nama baru      : ').trim();
    if (namaBaru !== '')
        produk.nama = namaBaru;
    const kategoriBaru = readlineSync.question('Kategori baru  : ').trim();
    if (kategoriBaru !== '')
        produk.kategori = kategoriBaru;
    const ukuranBaru = readlineSync.question('Ukuran baru    : ').trim();
    if (ukuranBaru !== '')
        produk.ukuran = ukuranBaru;
    const hargaBaru = readlineSync.question('Harga baru     : ').trim();
    if (hargaBaru !== '') {
        const h = Number(hargaBaru);
        if (isNaN(h) || h < 0 || !Number.isInteger(h)) {
            console.log('  Harga tidak valid, perubahan harga dibatalkan.');
        }
        else {
            produk.harga = h;
        }
    }
    const stokBaru = readlineSync.question('Stok baru      : ').trim();
    if (stokBaru !== '') {
        const s = Number(stokBaru);
        if (isNaN(s) || s < 0 || !Number.isInteger(s)) {
            console.log('  Stok tidak valid, perubahan stok dibatalkan.');
        }
        else {
            produk.stok = s;
        }
    }
    const tersediaBaru = readlineSync.question('Tersedia (iya/tidak) : ').trim().toLowerCase();
    if (tersediaBaru !== '') {
        if (tersediaBaru === 'iya' || tersediaBaru === 'ya') {
            produk.tersedia = true;
        }
        else if (tersediaBaru === 'tidak' || tersediaBaru === 'no') {
            produk.tersedia = false;
        }
        else {
            console.log('  Input tersedia tidak valid, dibiarkan seperti semula.');
        }
    }
    console.log('  Data berhasil diubah!');
}
// === DELETE ===
function fungsiDelete() {
    console.log('\n=== HAPUS PRODUK ===');
    if (daftarProduk.length === 0) {
        console.log('  Belum ada produk untuk dihapus.');
        return;
    }
    console.log('Daftar ID yang tersedia:');
    daftarProduk.forEach((p) => {
        console.log(`  - [${p.id}] ${p.nama}`);
    });
    console.log('');
    const id = readlineSync.question('Masukkan ID produk yang dihapus: ').trim();
    const index = daftarProduk.findIndex((p) => p.id.toLowerCase() === id.toLowerCase());
    if (index === -1) {
        console.log('  ID tidak ditemukan.');
        return;
    }
    // Tambahkan tanda seru (!) di sini
    const produk = daftarProduk[index];
    console.log(`Produk ditemukan: [${produk.id}] ${produk.nama} | Rp${produk.harga.toLocaleString('id-ID')} | Stok: ${produk.stok}`);
    const konfirmasi = readlineSync.question('Yakin hapus? (iya/tidak): ').trim().toLowerCase();
    if (konfirmasi === 'iya' || konfirmasi === 'ya') {
        daftarProduk.splice(index, 1);
        console.log('  Data berhasil dihapus!');
    }
    else {
        console.log('  Penghapusan dibatalkan.');
    }
}

// === SEARCH ===
function fungsiSearch() {
    console.log('\n=== CARI PRODUK ===');
    const keyword = readlineSync.question('Masukkan nama / kategori: ').trim().toLowerCase();
    if (keyword === '') {
        console.log('  Kata kunci tidak boleh kosong.');
        return;
    }
    const hasil = daftarProduk.filter((p) => p.nama.toLowerCase().includes(keyword) ||
        p.kategori.toLowerCase().includes(keyword));
    if (hasil.length === 0) {
        console.log('  Produk tidak ditemukan.');
        return;
    }
    console.log(`Ditemukan ${hasil.length} produk:`);
    hasil.forEach((p, i) => {
        console.log(`${i + 1}. [${p.id}] ${p.nama} | ${p.kategori} | ${p.ukuran} | ` +
            `Rp${p.harga.toLocaleString('id-ID')} | Stok: ${p.stok} | ` +
            `${p.tersedia ? 'Tersedia' : 'Tidak'}`);
    });
}
// Diskon otomatis berdasarkan total belanja (hasilnya dalam persen)
function hitungDiskon(total) {
    if (total >= 500000)
        return 10;
    if (total >= 250000)
        return 5;
    return 0;
}
function fungsiTransaksi() {
    console.log('\n=== TRANSAKSI KASIR ===');
    if (daftarProduk.length === 0) {
        console.log('  Belum ada produk untuk dijual.');
        return;
    }
    const keranjang = [];
    console.log('Daftar produk:');
    daftarProduk.forEach((p) => {
        console.log(`  - [${p.id}] ${p.nama} | ${p.ukuran} | ` +
            `Rp${p.harga.toLocaleString('id-ID')} | Stok: ${p.stok} | ` +
            `${p.tersedia ? 'Tersedia' : 'Tidak tersedia'}`);
    });
    console.log('\nDiskon: belanja min. Rp250.000 dapat 5%, min. Rp500.000 dapat 10%');
    console.log('(Kosongkan ID jika sudah selesai memilih)\n');
    // Pilih produk sampai kasir mengosongkan ID
    while (true) {
        const id = readlineSync.question('ID produk : ').trim();
        if (id === '')
            break;
        const produk = cariProdukById(id);
        if (!produk) {
            console.log('  ID tidak ditemukan.');
            continue;
        }
        if (!produk.tersedia) {
            console.log('  Produk ini ditandai tidak tersedia (ubah lewat menu Update).');
            continue;
        }
        if (produk.stok === 0) {
            console.log('  Stok produk ini habis.');
            continue;
        }
        // Hitung sisa stok setelah dikurangi yang sudah ada di keranjang
        const item = keranjang.find((k) => k.produk.id === produk.id);
        const sudahDiKeranjang = item ? item.jumlah : 0;
        const sisa = produk.stok - sudahDiKeranjang;
        if (sisa <= 0) {
            console.log('  Semua stok produk ini sudah ada di keranjang.');
            continue;
        }
        const jumlah = tanyaAngkaBulat(`Jumlah (maks ${sisa}) : `);
        if (jumlah === 0) {
            console.log('  Jumlah harus lebih dari 0.');
            continue;
        }
        if (jumlah > sisa) {
            console.log(`  Stok tidak cukup, sisa ${sisa}.`);
            continue;
        }
        if (item) {
            item.jumlah += jumlah;
        }
        else {
            keranjang.push({ produk, jumlah });
        }
        console.log(`  ${produk.nama} x${jumlah} masuk keranjang.`);
    }
    if (keranjang.length === 0) {
        console.log('  Keranjang kosong, transaksi dibatalkan.');
        return;
    }
    // Hitung total dan diskon
    let total = 0;
    keranjang.forEach((k) => {
        total += k.produk.harga * k.jumlah;
    });
    const persen = hitungDiskon(total);
    const potongan = Math.round((total * persen) / 100);
    const totalAkhir = total - potongan;
    console.log('\n--- RINGKASAN BELANJA ---');
    keranjang.forEach((k, i) => {
        const subtotal = k.produk.harga * k.jumlah;
        console.log(`${i + 1}. ${k.produk.nama} x${k.jumlah} = Rp${subtotal.toLocaleString('id-ID')}`);
    });
    console.log(`Total      : Rp${total.toLocaleString('id-ID')}`);
    console.log(`Diskon ${persen}% : -Rp${potongan.toLocaleString('id-ID')}`);
    console.log(`Total Bayar: Rp${totalAkhir.toLocaleString('id-ID')}`);
    // Pembayaran
    let bayar = 0;
    while (true) {
        bayar = tanyaAngkaBulat('\nUang bayar (Rp, isi 0 untuk batal): ');
        if (bayar === 0) {
            console.log('  Transaksi dibatalkan.');
            return;
        }
        if (bayar < totalAkhir) {
            console.log(`  Uang kurang Rp${(totalAkhir - bayar).toLocaleString('id-ID')}.`);
            continue;
        }
        break;
    }
    const kembalian = bayar - totalAkhir;
    // Kurangi stok setelah pembayaran berhasil
    keranjang.forEach((k) => {
        k.produk.stok -= k.jumlah;
    });
    // Cetak struk
    console.log('\n=============================================');
    console.log(`          ${NAMA_TOKO}`);
    console.log(`          ${new Date().toLocaleString('id-ID')}`);
    console.log('=============================================');
    keranjang.forEach((k) => {
        const subtotal = k.produk.harga * k.jumlah;
        console.log(`${k.produk.nama}`);
        console.log(`  ${k.jumlah} x Rp${k.produk.harga.toLocaleString('id-ID')} = Rp${subtotal.toLocaleString('id-ID')}`);
    });
    console.log('---------------------------------------------');
    console.log(`Total      : Rp${total.toLocaleString('id-ID')}`);
    console.log(`Diskon ${persen}% : -Rp${potongan.toLocaleString('id-ID')}`);
    console.log(`Total Bayar: Rp${totalAkhir.toLocaleString('id-ID')}`);
    console.log(`Bayar      : Rp${bayar.toLocaleString('id-ID')}`);
    console.log(`Kembalian  : Rp${kembalian.toLocaleString('id-ID')}`);
    console.log('=============================================');
    console.log('        Terima kasih sudah berbelanja!');
}

// === MENU UTAMA ===
function mainMenu() {
    while (isRunning) {
        tampilkanMenu();
        const input = readlineSync.question('Masukkan Pilihan Menu (1-7): ').trim();
        if (input === '') {
            console.log('  Pilihan menu tidak valid.');
            continue;
        }
        const pilihanMenu = Number(input);
        if (isNaN(pilihanMenu) || !Number.isInteger(pilihanMenu)) {
            console.log('  Pilihan menu tidak valid.');
            continue;
        }
        switch (pilihanMenu) {
            case 1:
                fungsiCreate();
                break;
            case 2:
                fungsiRead();
                break;
            case 3:
                fungsiUpdate();
                break;
            case 4:
                fungsiDelete();
                break;
            case 5:
                fungsiSearch();
                break;
            case 6:
                fungsiTransaksi();
                break;
            case 7:
                isRunning = false;
                console.log('Terima kasih! Program telah selesai.');
                break;
            default:
                console.log('  Pilihan menu tidak valid. Silakan pilih 1-7.');
        }
        if (isRunning)
            readlineSync.question('\nTekan Enter untuk lanjut...');
    }
}
console.log('Memulai Aplikasi...');
mainMenu();
//# sourceMappingURL=index.js.map