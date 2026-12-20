# E-Kwitansi RSI Arofah

Aplikasi Next.js untuk membuat dan mencetak kwitansi elektronik Rumah Sakit Islam Arofah.
Desain **sepenuhnya mengikuti token dan markup** `rsi_arofah_e_kwitansi_design_system.md`:
palet warna penuh, radius (sm 4 / DEFAULT 8 / md 12 / lg 16), spacing `gutter-*`,
tipografi PT Serif / PT Sans / PT Mono dengan token `display-lg`, `headline-lg`, `title-md`,
`body-md`, `label-md`, `mono-md`, serta ikon Material Symbols (verified, copy, print).
Referensi pendukung:

- `e_kwitansi_rsi_arofah/code.html`
- `print_preview_receipt/code.html`
- `ekwitansi.jpeg`

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Fitur

- Isian: **Nomor Kwitansi**, **Untuk Pembayaran**, **Nilai (Rp)**, **Nama Kasir**.
- **Sudah Terima Dari** ditetapkan statis: `TN. SUWARDI ANWAR` (tidak diedit).
- **Terbilang otomatis** huruf kapital, mis. `DUA JUTA SEBELAS RIBU ... RUPIAH` (tanpa titik, sesuai desain).
- **Nominal** ditampilkan sesuai sistem: `Rp 2,011,248.00`.
- **Tanggal otomatis** memakai tanggal saat kwitansi dibuat: `Mojokerto, 20 NOVEMBER 2026`.
- **QR code / barcode** berisi nama kasir, terbilang, nomor kwitansi, dan jumlah Rp.
- Logo memakai `public/logo.png` (salinan dari `logo (1).png`).
- **Default:** kertas **A4 Lanskap** dengan kwitansi ukuran kecil (lebar 180 mm) di tengah halaman.
- Pilihan lain: **A4 Potret** dan **A5 Lanskap**.
- Dua tombol cetak:
  - **Cetak Kwitansi** → dialog cetak langsung di halaman utama.
  - **Buka Halaman Cetak** → membuka `/print`, dialog cetak muncul otomatis (fallback jika `window.print()` diblokir).
- Data tersimpan di `localStorage` sehingga halaman `/print` memakai isian terakhir.

## Verifikasi

```bash
npm run build
```

Build produksi berhasil; halaman `/` dan `/print` dirender sebagai static content.

## Struktur penting

- `src/app/page.tsx` — form + preview dan pilihan ukuran kertas.
- `src/app/print/page.tsx` — halaman cetak tanpa form, auto-print.
- `src/components/Receipt.tsx` — komponen kwitansi (ribbon, kop surat, field, nominal, QR, tanda tangan kasir).
- `src/app/globals.css` — design tokens, tipografi PT Serif / PT Sans / PT Mono, dan `@media print`.
- `src/lib/terbilang.ts` — terbilang rupiah, format angka sistem, format tanggal Indonesia.
- `src/lib/types.ts` — tipe data kwitansi dan kunci localStorage.

## Catatan

Jika dialog cetak tidak muncul otomatis pada `/print`, tombol **Cetak Ulang** tersedia di halaman tersebut.
Pada dialog cetak browser, pastikan **Background graphics** aktif agar warna emerald dan kotak nominal ikut tercetak.
