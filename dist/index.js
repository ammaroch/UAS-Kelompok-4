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
// === MENU UTAMA ===
function mainMenu() {
    while (isRunning) {
        tampilkanMenu();
        const input = readlineSync.question('Masukkan Pilihan Menu (1-7): ').trim();
        if (input === '') {
            console.log('❌ Pilihan menu tidak valid.');
            continue;
        }
        const pilihanMenu = parseInt(input, 10);
        if (isNaN(pilihanMenu)) {
            console.log('❌ Pilihan menu tidak valid.');
            continue;
        }
        switch (pilihanMenu) {
            case 1:
                console.log('[Sigma] Create');
                break;
            case 2:
                console.log('[Sigma] Read');
                break;
            case 3:
                console.log('[Sigma] Update');
                break;
            case 4:
                console.log('[Sigma] Delete');
                break;
            case 5:
                console.log('[Sigma] Search');
                break;
            case 6:
                console.log('[Sigma] Transaksi');
                break;
            case 7:
                isRunning = false;
                console.log('Terima kasih! Program selesai.');
                break;
            default:
                console.log('❌ Pilihan menu tidak valid. Silakan pilih 1-7.');
        }
        if (isRunning)
            readlineSync.question('\nTekan Enter untuk lanjut...');
    }
}
console.log('Memulai Aplikasi...');
mainMenu();
console.log('Aplikasi telah berhenti.');
//# sourceMappingURL=index.js.map