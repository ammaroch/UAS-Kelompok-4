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
let daftarProduk = [];
let isRunning = true;
const NAMA_TOKO = 'TOKO PAKAIAN KELOMPOK 4';
// === FUNGSI BANTU ===
function cariProdukById(id) {
    return daftarProduk.find((p) => p.id.toLowerCase() === id.toLowerCase());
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
    // NESTED IF 3 TINGKAT
    if (id === '') {
        console.log(' ID tidak boleh kosong.');
        return;
    }
    else {
        if (cariProdukById(id) !== undefined) {
            console.log(' ID sudah terdaftar.');
            return;
        }
        else {
            const nama = readlineSync.question('Nama Produk   : ').trim();
            if (nama === '') {
                console.log(' Nama tidak boleh kosong.');
                return;
            }
            const kategori = readlineSync.question('Kategori      : ').trim();
            if (kategori === '') {
                console.log(' Kategori tidak boleh kosong.');
                return;
            }
            const ukuran = readlineSync.question('Ukuran        : ').trim();
            if (ukuran === '') {
                console.log(' Ukuran tidak boleh kosong.');
                return;
            }
            const harga = Number(readlineSync.question('Harga (Rp)    : ').trim());
            if (isNaN(harga) || harga < 0) {
                console.log(' Harga harus angka dan tidak negatif.');
                return;
            }
            const stok = Number(readlineSync.question('Stok          : ').trim());
            if (isNaN(stok) || stok < 0 || !Number.isInteger(stok)) {
                console.log(' Stok harus bilangan bulat positif.');
                return;
            }
            const tersediaInput = readlineSync.question('Tersedia? (ya/tidak): ').trim().toLowerCase();
            const tersedia = tersediaInput === 'ya';
            daftarProduk.push({ id, nama, kategori, ukuran, harga, stok, tersedia });
            console.log(' Data berhasil ditambahkan!');
        }
    }
}
// === MENU UTAMA ===
function mainMenu() {
    while (isRunning) {
        tampilkanMenu();
        const input = readlineSync.question('Masukkan Pilihan Menu (1-7): ').trim();
        if (input === '') {
            console.log(' Pilihan menu tidak valid.');
            continue;
        }
        const pilihanMenu = parseInt(input, 10);
        if (isNaN(pilihanMenu)) {
            console.log(' Pilihan menu tidak valid.');
            continue;
        }
        switch (pilihanMenu) {
            case 1:
                fungsiCreate();
                break;
            case 2:
                console.log('[SIGMA] Read');
                break;
            case 3:
                console.log('[SIGMA] Update');
                break;
            case 4:
                console.log('[SIGMA] Delete');
                break;
            case 5:
                console.log('[SIGMA] Search');
                break;
            case 6:
                console.log('[SIGMA] Transaksi');
                break;
            case 7:
                isRunning = false;
                console.log('Terima kasih! Program selesai.');
                break;
            default:
                console.log(' Pilihan menu tidak valid. Silakan pilih 1-7.');
        }
        if (isRunning)
            readlineSync.question('\nTekan Enter untuk lanjut...');
    }
}
//loop utama
console.log('Memulai Aplikasi...');
mainMenu();
//# sourceMappingURL=index.js.map