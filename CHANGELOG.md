# Changelog

Semua perubahan penting pada Aplikasi Notifikasi PWA dicatat di file ini.
Format mengikuti [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/).

## [Versi 16] — 23 Desember 2026, 17.17 WIB

### Ditambah

- Mode Administrator dengan password dari env yang diperiksa di
  server, kunci setelah tiga kali salah, kode buka blokir lewat
  Telegram, sesi 24 jam, dan menu Administrator berisi daftar
  perangkat, tes per perangkat, serta hapus perangkat.

## [Versi 15] — 23 Desember 2026, 17.01 WIB

### Diubah

- Kumpulan perbaikan tampilan kartu Notifikasi push: satu tombol
  Aktifkan/Matikan, pil izin Disetujui/Ditolak/Belum diminta, nama
  "Izin notifikasi perangkat", hasil Periksa kesehatan dengan
  penekanan tebal berwarna (TELAH TERSEDIA, TELAH MENCATAT,
  TIDAK ADA, TIDAK MENCATAT), jam terakhir terlihat font mono,
  dan toast error tebal berawalan tanda seru.

## [Versi 14] — 23 Desember 2026, 14.19 WIB

### Ditambah

- Pemeriksaan kesehatan notifikasi tanpa mengirim push.
- Pemeriksaan kesehatan perangkat otomatis dari database, pagi
  sekitar 07.00 laporan Telegram selalu terkirim dan sore sekitar
  19.00 hanya bila ada perangkat bermasalah, diformat tabel rich
  lewat sendRichMessage.
- Tanda terima push per perangkat, kolom push_terakhir di database
  dan terbaca lewat API data.
- Perbaikan area aman atas pada iPhone.
- Tombol notifikasi menjadi satu: Aktifkan biru saat belum aktif,
  Matikan merah saat sudah aktif.

## [Versi 13] — 22 Desember 2026, 19.13 WIB

### Diubah

- Kepala daftar tugas dan error menempel di atas saat digulir.
- Info data terakhir diambil tampil relatif per menit.

## [Versi 12] — 22 Desember 2026, 18.57 WIB

### Diubah

- Tombol Reset filter menjadi merah dengan label Reset.
- Opsi dropdown status dan pengulangan tampil Proper.
- Popup loading tombol Muat ulang selalu muncul saat diklik.
- Data tidak lagi dimuat otomatis; header menampilkan jam berjalan
  dan waktu data terakhir diambil.
- Pemberitahuan kecil tampil lebih lama dan tidak tertutup blur.
- Tombol Ubah perangkat berwarna ungu.
- Pil Aktif dan Nonaktif berwarna hijau/merah dengan emoji lonceng.
- Tombol Muat ulang berwarna hijau gelap.

### Ditambah

- Laporan error dapat dipilih dan dihapus sekaligus.

## [Versi 11] — 22 Desember 2026, 18.44 WIB

### Ditambah

- Tombol Reset filter pada daftar tugas dan error.
- Tombol Tutup pada formulir Tambah tugas.
- Rekomendasi jadwal cepat lebih banyak dalam satu baris geser.

### Diperbaiki

- Nama opsi filter perangkat tidak lagi dobel.
- Popup loading muncul langsung saat menyimpan tugas atau perangkat.

## [Versi 10] — 22 Desember 2026, 18.33 WIB

### Diubah

- Pilihan tema menjadi satu tombol yang bergilir Terang, Gelap, Sistem.
- Scrollbar halaman disembunyikan.

### Ditambah

- Pencarian dan filter dropdown pada daftar tugas dan error.
- Perangkat tujuan setiap tugas dapat diubah dari kartunya.

## [Versi 09] — 22 Desember 2026, 14.41 WIB

### Ditambah

- Tombol Perbarui aplikasi dan pemeriksaan versi terbaru otomatis
  setiap aplikasi dibuka.

## [Versi 08] — 22 Desember 2026, 14.38 WIB

### Diperbaiki

- Langganan notifikasi diperbarui otomatis setiap aplikasi dibuka.

## [Versi 07] — 22 Desember 2026, 14.31 WIB

### Diperbaiki

- Parameter wajib yang kosong ditolak di semua rute dan tidak dicatat.

## [Versi 06] — 22 Desember 2026, 14.06 WIB

### Diubah

- Kolom tanggal pada sheet error tampil seragam dd-MM-yyyy HH:mm.

## [Versi 05] — 22 Desember 2026, 14.00 WIB

### Ditambah

- Rute pantau data GET /data pada Worker untuk integrasi bot lain.

## [Versi 04] — 22 Desember 2026, 13.05 WIB

### Diubah

- Tugas cermin yang jadwalnya hilang dari import_tugas kini ikut terhapus.
- Kolom tanggal pada spreadsheet tampil seragam dd-MM-yyyy HH:mm.

## [Versi 03] — 22 Desember 2026, 12.49 WIB

### Ditambah

- Perangkat tujuan tugas dapat dipilih beberapa sekaligus melalui daftar
  centang.
- Sinkronisasi otomatis jadwal dari Financial App melalui sheet
  import_tugas.

### Diubah

- Nama aplikasi menjadi Notification App di seluruh tampilan dan judul
  bawaan notifikasi.
- Bahasa antarmuka dibuat profesional dan hangat tanpa sapaan personal.

## [Versi 02] — 22 Desember 2026, 12.10 WIB

### Ditambahkan
- Bagian Riwayat versi pada kartu Tentang di tab Pengaturan.
- Pilihan tema Terang, Gelap, dan Sistem dengan latar putih atau hitam;
  pilihan tema diingat pada masing-masing perangkat.
- Pencatatan perangkat terdaftar pada sheet `notifikasi_perangkat` dan
  pilihan Perangkat tujuan berupa dropdown berisi Semua Perangkat serta
  perangkat yang aktif.
- Pemilih jadwal buatan sendiri dengan tombol cepat +5 menit, +1 jam, dan
  Besok 08.00; kalender popup menutup sendiri setelah menit dipilih.
- Popup loading dengan lonceng bergoyang dan cincin berputar saat data
  dimuat atau dimuat ulang, disertai kerangka kartu pada muatan pertama.
- Petunjuk "Klik notifikasi untuk membuka link" yang otomatis ditambahkan
  pada notifikasi tugas dan error yang memiliki link tujuan.
- Perapihan kartu laporan error: garis aksen status, pil status berikon,
  pil jumlah kejadian, dan pil waktu push terakhir.
- Pemuatan data otomatis saat aplikasi dibuka kembali dari latar belakang.

### Diubah
- Tombol dan label status kini berwarna sesuai fungsinya: biru untuk aksi
  utama, hijau untuk mengaktifkan dan menyelesaikan, kuning untuk
  menonaktifkan dan menandai dibaca, merah untuk menghapus dan error baru.

## [Versi 01] — 22 Desember 2026, 11.35 WIB

### Ditambahkan
- Rilis awal Aplikasi Notifikasi Mas sebagai PWA di GitHub Pages.
- Daftar tugas terjadwal yang tersimpan di spreadsheet, dengan pengulangan
  sekali, harian, mingguan, dan bulanan.
- Daftar laporan error yang dicatat melalui URL, dengan peredam error
  berulang dalam 10 menit.
- Notifikasi Web Push ke perangkat terdaftar melalui Cloudflare Worker,
  termasuk pengiriman ke perangkat tertentu berdasarkan nama.
- Tab Pengaturan untuk kunci akses, nama perangkat, dan pengujian
  notifikasi.
