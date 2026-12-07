import * as readlineSync from 'readline-sync';

// ============================================================
// [TIPE DATA & VARIABEL]
// ============================================================
interface Produk {
  id: string;
  nama: string;
  kategori: string;
  ukuran: string;
  harga: number;
  stok: number;
  tersedia: boolean;
}

interface ItemKeranjang {
  produk: Produk;
  jumlah: number;
}

// ============================================================
// [SEED DATA — 5 PRODUK]
// ============================================================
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
  {
    id: 'P04',
    nama: 'Kaos Polos Cotton',
    kategori: 'Atasan',
    ukuran: 'M',
    harga: 75000,
    stok: 20,
    tersedia: true,
  },
  {
    id: 'P05',
    nama: 'Rok Plisket',
    kategori: 'Bawahan',
    ukuran: 'S',
    harga: 125000,
    stok: 12,
    tersedia: true,
  },
];

let isRunning: boolean = true;
const NAMA_TOKO: string = 'TOKO PAKAIAN KELOMPOK 4';

// ============================================================
// [MAP MEMBER]
// ============================================================
const memberMap: Map<string, boolean> = new Map();
memberMap.set('budi', true);
memberMap.set('sari', true);
memberMap.set('andi', true);

function cekMember(nama: string): boolean {
  return memberMap.has(nama.toLowerCase());
}

// ============================================================
// [FUNGSI BANTU]
// ============================================================
function cariProdukById(id: string): Produk | undefined {
  return daftarProduk.find((p) => p.id.toLowerCase() === id.toLowerCase());
}

function tanyaBoolean(prompt: string): boolean {
  while (true) {
    const ans = readlineSync.question(prompt).trim().toLowerCase();
    if (ans === 'iya' || ans === 'ya') return true;
    if (ans === 'tidak' || ans === 'no') return false;
    console.log('  Masukkan "iya" atau "tidak".');
  }
}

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

// ============================================================
// [TAMPILAN MENU]
// ============================================================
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

// ============================================================
// [CREATE]
// ============================================================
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

// ============================================================
// [READ]
// ============================================================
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

  const mauDetail = readlineSync
    .question('\nLihat detail berdasarkan ID? (iya/tidak): ')
    .trim()
    .toLowerCase();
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

// ============================================================
// [UPDATE]
// ============================================================
function fungsiUpdate(): void {
  console.log('\n=== UBAH PRODUK ===');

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

  const tersediaBaru = readlineSync
    .question('Tersedia (iya/tidak) : ')
    .trim()
    .toLowerCase();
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

// ============================================================
// [DELETE]
// ============================================================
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
  const index = daftarProduk.findIndex(
    (p) => p.id.toLowerCase() === id.toLowerCase()
  );

  if (index === -1) {
    console.log('  ID tidak ditemukan.');
    return;
  }

  const produk = daftarProduk[index]!;
  console.log(
    `Produk ditemukan: [${produk.id}] ${produk.nama} | Rp${produk.harga.toLocaleString('id-ID')} | Stok: ${produk.stok}`
  );

  const konfirmasi = readlineSync
    .question('Yakin hapus? (iya/tidak): ')
    .trim()
    .toLowerCase();

  if (konfirmasi === 'iya' || konfirmasi === 'ya') {
    daftarProduk.splice(index, 1);
    console.log('  Data berhasil dihapus!');
  } else {
    console.log('  Penghapusan dibatalkan.');
  }
}

// ============================================================
// [SEARCH — memakai for...of]
// ============================================================
function fungsiSearch(): void {
  console.log('\n=== CARI PRODUK ===');

  const keyword = readlineSync
    .question('Masukkan nama / kategori: ')
    .trim()
    .toLowerCase();
  if (keyword === '') {
    console.log('  Kata kunci tidak boleh kosong.');
    return;
  }

  const hasil = daftarProduk.filter(
    (p) =>
      p.nama.toLowerCase().includes(keyword) ||
      p.kategori.toLowerCase().includes(keyword)
  );

  if (hasil.length === 0) {
    console.log('  Produk tidak ditemukan.');
    return;
  }

  console.log(`Ditemukan ${hasil.length} produk:`);
  // for...of untuk memenuhi ketentuan pengulangan
  let no = 1;
  for (const p of hasil) {
    console.log(
      `${no}. [${p.id}] ${p.nama} | ${p.kategori} | ${p.ukuran} | ` +
        `Rp${p.harga.toLocaleString('id-ID')} | Stok: ${p.stok} | ` +
        `${p.tersedia ? 'Tersedia' : 'Tidak'}`
    );
    no++;
  }
}

// ============================================================
// [TRANSAKSI]
// ============================================================
function hitungDiskon(total: number): number {
  if (total >= 500000) return 10;
  if (total >= 250000) return 5;
  return 0;
}

function fungsiTransaksi(): void {
  console.log('\n=== TRANSAKSI KASIR ===');

  if (daftarProduk.length === 0) {
    console.log('  Belum ada produk untuk dijual.');
    return;
  }

  const keranjang: ItemKeranjang[] = [];

  console.log('Daftar produk:');
  daftarProduk.forEach((p) => {
    console.log(
      `  - [${p.id}] ${p.nama} | ${p.ukuran} | ` +
        `Rp${p.harga.toLocaleString('id-ID')} | Stok: ${p.stok} | ` +
        `${p.tersedia ? 'Tersedia' : 'Tidak tersedia'}`
    );
  });
  console.log(
    '\nDiskon: belanja min. Rp250.000 dapat 5%, min. Rp500.000 dapat 10%'
  );
  console.log('(Kosongkan ID jika sudah selesai memilih)\n');

  while (true) {
    const id = readlineSync.question('ID produk : ').trim();
    if (id === '') break;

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
    } else {
      keranjang.push({ produk, jumlah });
    }
    console.log(`  ${produk.nama} x${jumlah} masuk keranjang.`);
  }

  if (keranjang.length === 0) {
    console.log('  Keranjang kosong, transaksi dibatalkan.');
    return;
  }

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
    console.log(
      `${i + 1}. ${k.produk.nama} x${k.jumlah} = Rp${subtotal.toLocaleString('id-ID')}`
    );
  });
  console.log(`Total      : Rp${total.toLocaleString('id-ID')}`);
  console.log(`Diskon ${persen}% : -Rp${potongan.toLocaleString('id-ID')}`);
  console.log(`Total Bayar: Rp${totalAkhir.toLocaleString('id-ID')}`);

  // === CEK MEMBER (pakai Map.has) ===
  const namaPelanggan = readlineSync
    .question('\nNama pelanggan (Enter untuk non-member): ')
    .trim();
  if (namaPelanggan !== '') {
    if (cekMember(namaPelanggan)) {
      console.log(`  ✅ ${namaPelanggan} terdaftar sebagai member.`);
    } else {
      console.log(`  ℹ️  ${namaPelanggan} bukan member.`);
    }
  }

  // Pembayaran
  let bayar = 0;
  while (true) {
    bayar = tanyaAngkaBulat('\nUang bayar (Rp, isi 0 untuk batal): ');
    if (bayar === 0) {
      console.log('  Transaksi dibatalkan.');
      return;
    }
    if (bayar < totalAkhir) {
      console.log(
        `  Uang kurang Rp${(totalAkhir - bayar).toLocaleString('id-ID')}.`
      );
      continue;
    }
    break;
  }
  const kembalian = bayar - totalAkhir;

  keranjang.forEach((k) => {
    k.produk.stok -= k.jumlah;
  });

  console.log('\n=============================================');
  console.log(`          ${NAMA_TOKO}`);
  console.log(`          ${new Date().toLocaleString('id-ID')}`);
  console.log('=============================================');
  keranjang.forEach((k) => {
    const subtotal = k.produk.harga * k.jumlah;
    console.log(`${k.produk.nama}`);
    console.log(
      `  ${k.jumlah} x Rp${k.produk.harga.toLocaleString('id-ID')} = Rp${subtotal.toLocaleString('id-ID')}`
    );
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

// ============================================================
// [MENU UTAMA]
// ============================================================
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

    if (isRunning) readlineSync.question('\nTekan Enter untuk lanjut...');
  }
}

console.log('Memulai Aplikasi...');
mainMenu();