import * as readlineSync from 'readline-sync';

interface Produk {
  id: string;
  nama: string;
  kategori: string;
  ukuran: string;
  harga: number;
  stok: number;
  tersedia: boolean;
}

// === 3 PRODUK LOKAL YANG SUDAH DITAMBAHKAN ===
let daftarProduk: Produk[] = [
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

let isRunning: boolean = true;
const NAMA_TOKO: string = 'TOKO PAKAIAN KELOMPOK 4';

// === FUNGSI BANTU ===
function cariProdukById(id: string): Produk | undefined {
  return daftarProduk.find((p) => p.id.toLowerCase() === id.toLowerCase());
}

// Validasi input boolean yang konsisten
function tanyaBoolean(prompt: string): boolean {
  while (true) {
    const ans = readlineSync.question(prompt).trim().toLowerCase();
    if (ans === 'iya' || ans === 'ya') return true;
    if (ans === 'tidak' || ans === 'no') return false;
    console.log('  Masukkan "iya" atau "tidak".');
  }
}

// Validasi angka bulat >= 0
function tanyaAngkaBulat(prompt: string): number {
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

// === CREATE ===
function fungsiCreate(): void {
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
  if (nama === '') { console.log('  Nama tidak boleh kosong.'); return; }

  const kategori = readlineSync.question('Kategori      : ').trim();
  if (kategori === '') { console.log('  Kategori tidak boleh kosong.'); return; }

  const ukuran = readlineSync.question('Ukuran        : ').trim();
  if (ukuran === '') { console.log('  Ukuran tidak boleh kosong.'); return; }

      const harga = Number(readlineSync.question('Harga (Rp)    : ').trim());
      if (isNaN(harga) || harga < 0) {
        console.log('❌ Harga harus angka dan tidak negatif.');
        return;
      }

      const stok = Number(readlineSync.question('Stok          : ').trim());
      if (isNaN(stok) || stok < 0 || !Number.isInteger(stok)) {
        console.log('❌ Stok harus bilangan bulat positif.');
        return;
      }

      const tersediaInput = readlineSync.question('Tersedia? (y/n): ').trim().toLowerCase();
      const tersedia: boolean = tersediaInput === 'y';

  daftarProduk.push({ id, nama, kategori, ukuran, harga, stok, tersedia });
  console.log('  Data berhasil ditambahkan!');
}

// === READ ===
function fungsiRead(): void {
  console.log('\n=== DAFTAR PRODUK ===');

  if (daftarProduk.length === 0) {
    console.log('  Data produk masih kosong.');
    return;
  }

  daftarProduk.forEach((p, i) => {
    console.log(
      `${i + 1}. [${p.id}] ${p.nama} | ${p.kategori} | ${p.ukuran} | ` +
      `Rp${p.harga.toLocaleString('id-ID')} | Stok: ${p.stok} | ` +
      `${p.tersedia ? 'Tersedia' : 'Tidak'}`
    );
  });

  const mauDetail = readlineSync.question('\nLihat detail berdasarkan ID? (y/n): ').trim().toLowerCase();
  if (mauDetail === 'y') {
    const id = readlineSync.question('Masukkan ID produk: ').trim();
    const produk = cariProdukById(id);

    if (!produk) {
      console.log('❌ ID tidak ditemukan.');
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
function fungsiUpdate(): void {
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
  if (namaBaru !== '') produk.nama = namaBaru;

  const kategoriBaru = readlineSync.question('Kategori baru  : ').trim();
  if (kategoriBaru !== '') produk.kategori = kategoriBaru;

  const ukuranBaru = readlineSync.question('Ukuran baru    : ').trim();
  if (ukuranBaru !== '') produk.ukuran = ukuranBaru;

  const hargaBaru = readlineSync.question('Harga baru     : ').trim();
  if (hargaBaru !== '') {
    const h = Number(hargaBaru);
    if (isNaN(h) || h < 0 || !Number.isInteger(h)) {
      console.log('  Harga tidak valid, perubahan harga dibatalkan.');
    } else {
      produk.harga = h;
    }
  }

  const stokBaru = readlineSync.question('Stok baru      : ').trim();
  if (stokBaru !== '') {
    const s = Number(stokBaru);
    if (isNaN(s) || s < 0 || !Number.isInteger(s)) {
      console.log('  Stok tidak valid, perubahan stok dibatalkan.');
    } else {
      produk.stok = s;
    }
  }

  const tersediaBaru = readlineSync.question('Tersedia (iya/tidak) : ').trim().toLowerCase();
  if (tersediaBaru !== '') {
    if (tersediaBaru === 'iya' || tersediaBaru === 'ya') {
      produk.tersedia = true;
    } else if (tersediaBaru === 'tidak' || tersediaBaru === 'no') {
      produk.tersedia = false;
    } else {
      console.log('  Input tersedia tidak valid, dibiarkan seperti semula.');
    }
  }

  console.log('  Data berhasil diubah!');
}
// === DELETE ===
function fungsiDelete(): void {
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
  const produk = daftarProduk[index]!;
  
  console.log(`Produk ditemukan: [${produk.id}] ${produk.nama} | Rp${produk.harga.toLocaleString('id-ID')} | Stok: ${produk.stok}`);

  const konfirmasi = readlineSync.question('Yakin hapus? (iya/tidak): ').trim().toLowerCase();
  if (konfirmasi === 'iya' || konfirmasi === 'ya') {
    daftarProduk.splice(index, 1);
    console.log('  Data berhasil dihapus!');
  } else {
    console.log('  Penghapusan dibatalkan.');
  }
}

// === MENU UTAMA ===
function mainMenu(): void {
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
      case 1: fungsiCreate(); break;
      case 2: fungsiRead(); break;
      case 3: fungsiUpdate(); break;
      case 4: fungsiDelete(); break;
      case 5: console.log('[TODO] Search'); break;
      case 6: console.log('[TODO] Transaksi'); break;
      case 7:
        isRunning = false;
        console.log('Terima kasih! Program telah selesai.');
        break;
      default:
        console.log('  Pilihan menu tidak valid. Silakan pilih 1-7.');
    }

    if (isRunning) readlineSync.question('\nTekan Enter untuk lanjut...');
  }
}

console.log('Memulai Aplikasi...');
mainMenu();