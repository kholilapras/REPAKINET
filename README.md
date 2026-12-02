# QuotaPick

Aplikasi rekomendasi paket kuota internet menggunakan metode TOPSIS, dibangun dengan React JS, Vite, dan Bootstrap.

## Fitur
- Tampilan modern dan responsif.
- Pilihan bahasa Indonesia (ID) dan Inggris (EN).
- Mode terang dan gelap dengan preferensi tersimpan di Local Storage.
- Notifikasi terbang (toast) untuk pesan kesalahan.
- Tombol tambah paket terhubung ke form dan validasi input.
- Tombol hitung rekomendasi hanya tampil jika minimal satu paket sudah ditambahkan.
- Perhitungan TOPSIS dan ranking rekomendasi.
- Konfirmasi sebelum menghapus paket.

## Kriteria TOPSIS

| Kriteria | Jenis | Bobot |
|---|---|---:|
| Kuota | Benefit | 1/3 |
| Harga | Cost | 1/3 |
| Masa aktif | Benefit | 1/3 |
