import * as readlineSync from 'readline-sync';

// === TIPE DATA & VARIABEL ===
interface Produk {
  id: string;
  nama: string;
  kategori: string;
  ukuran: string;
  harga: number;
  stok: number;
  tersedia: boolean;
}

let daftarProduk: Produk[] = [];
let isRunning: boolean = true;
const NAMA_TOKO: string = 'TOKO PAKAIAN KELOMPOK 4';

// === TAMPILAN MENU ===
function tampilkanMenu(): void {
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
function mainMenu(): void {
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
      case 1: console.log('[Sigma] Create'); break;
      case 2: console.log('[Sigma] Read');   break;
      case 3: console.log('[Sigma] Update'); break;
      case 4: console.log('[Sigma] Delete'); break;
      case 5: console.log('[Sigma] Search'); break;
      case 6: console.log('[Sigma] Transaksi'); break;
      case 7:
        isRunning = false;
        console.log('Terima kasih! Program selesai.');
        break;
      default:
        console.log('❌ Pilihan menu tidak valid. Silakan pilih 1-7.');
    }

    if (isRunning) readlineSync.question('\nTekan Enter untuk lanjut...');
  }
}

console.log('Memulai Aplikasi...');
mainMenu();