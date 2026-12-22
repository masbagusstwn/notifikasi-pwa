# Notifikasi Mas — Aplikasi Notifikasi PWA

PWA daftar tugas terjadwal dan laporan error, dengan push notification
saat aplikasi tertutup.

- Situs: https://masbagusstwn.github.io/notifikasi-pwa/
- Worker pengirim push + jembatan data:
  https://notifikasi-push.mas-bagusstwn.workers.dev
- Data tugas dan error tersimpan di spreadsheet (lewat Apps Script),
  tidak ada data pribadi di repo ini.

## Isi folder

- `index.html` — tampilan + logika aplikasi (tab Tugas, Error, Pengaturan)
- `manifest.json` — identitas aplikasi untuk dipasang di layar utama
- `sw.js` — service worker: cache app shell dan penerima push
- `icon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` — ikon

## Cara pakai

1. Buka situsnya, di iPhone tambahkan ke Layar Utama lalu buka dari ikonnya.
2. Di tab Pengaturan, isi kunci akses dan nama perangkat, lalu simpan.
3. Tekan "Aktifkan notifikasi", izinkan, lalu "Kirim tes" untuk memastikan.

Kunci akses disimpan hanya di perangkat masing-masing (localStorage),
tidak pernah ditulis di kode ini.
