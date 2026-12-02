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

<img width="1900" height="1066" alt="image" src="https://github.com/user-attachments/assets/2d5d9118-5f37-4739-99a7-b64219a7fba2" />

<img width="1891" height="1076" alt="image" src="https://github.com/user-attachments/assets/015a8fb1-42ff-4190-a12c-a2428ac57cd1" />

## Kriteria TOPSIS

| Kriteria | Jenis | Bobot |
|---|---|---:|
| Kuota | Benefit | 1/3 |
| Harga | Cost | 1/3 |
| Masa aktif | Benefit | 1/3 |
