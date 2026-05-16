
var dataPengguna = [
  { id: 1, nama: "Rina Wulandari", email: "rina@ut.ac.id", password: "rina123", role: "UPBJJ-UT", lokasi: "UPBJJ Jakarta" },
  { id: 2, nama: "Agus Pranoto", email: "agus@ut.ac.id", password: "agus123", role: "UPBJJ-UT", lokasi: "UPBJJ Makassar" },
  { id: 3, nama: "Siti Marlina", email: "siti@ut.ac.id", password: "siti123", role: "Puslaba", lokasi: "Pusat" },
  { id: 5, nama: "Admin SITTA", email: "admin@ut.ac.id", password: "admin123", role: "Administrator", lokasi: "Pusat" }
];

var dataBahanAjar = [
  { kodeLokasi: "0TMP01", kodeBarang: "EKMA4116", namaBarang: "Manajemen", jenisBarang: "BMP", edisi: "1", stok: 250, harga: 45000, gambar: "manajemen_keuangan.jpg" },
  { kodeLokasi: "0TMP01", kodeBarang: "BIOL4117", namaBarang: "Mikrobiologi", jenisBarang: "BMP", edisi: "2", stok: 120, harga: 60000, gambar: "mikrobiologi.jpg" },
  { kodeLokasi: "0TMP01", kodeBarang: "SKOM4101", namaBarang: "Pengantar Ilmu Komunikasi", jenisBarang: "BMP", edisi: "3", stok: 548, harga: 35000, gambar: "pengantar_komunikasi.jpg" },
  { kodeLokasi: "0TMP01", kodeBarang: "ADPU4334", namaBarang: "Kepemimpinan", jenisBarang: "BMP", edisi: "1", stok: 85, harga: 40000, gambar: "kepemimpinan.jpg" },
  { kodeLokasi: "0TMP01", kodeBarang: "PAUD4101", namaBarang: "Metode Pengembangan Kognitif", jenisBarang: "BMP", edisi: "2", stok: 310, harga: 55000, gambar: "paud_perkembangan.jpeg" }
];

var dataHistori = [
    {
        noDO: "2023001234",
        tanggal: "2025-08-25",
        item: "Manajemen (2x)",
        total: "Rp 90.000",
        status: "Dikirim"
    },
    {
        noDO: "2023005678",
        tanggal: "2025-08-26",
        item: "Mikrobiologi (1x)",
        total: "Rp 60.000",
        status: "Proses"
    }
];

var dataTracking = {
  "2023001234": {
    nomorDO: "2023001234", nama: "Rina Wulandari", status: "Dalam Perjalanan", ekspedisi: "JNE", perjalanan:[
      { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGERANG SELATAN" },
      { waktu: "2025-08-25 18:30:10", keterangan: "Diteruskan ke Kantor Jakarta Selatan" }
    ]
  }
};
