# REPAKINET - React JS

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

## Menjalankan proyek

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite, biasanya `http://localhost:5173`.

## Build production

```bash
npm run build
npm run preview
```

## Struktur folder

```text
repakinet-react/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    ├── components/
    │   ├── PaketForm.jsx
    │   ├── PaketTable.jsx
    │   ├── HasilRanking.jsx
    │   └── KonfirmasiHapus.jsx
    └── utils/
        ├── format.js
        ├── topsis.js
        └── translations.js
```

## Kriteria TOPSIS

| Kriteria | Jenis | Bobot |
|---|---|---:|
| Kuota | Benefit | 1/3 |
| Harga | Cost | 1/3 |
| Masa aktif | Benefit | 1/3 |

Data paket tersimpan sementara di state React dan akan kosong setelah halaman dimuat ulang.
