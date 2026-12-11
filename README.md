# HajatanOS

Platform all-in-one khusus untuk mengatur **pernikahan** — bukan semua
jenis acara: mempelai, akad & resepsi, tamu & undangan, anggaran, vendor,
rundown, checklist, dan tenaga rewang dalam satu dashboard.

Status: **scaffold awal MVP** (tugas hub CO-002). Pembagian tugas tim
sudah disetujui dan tidak ada tahap pilot — langsung eksekusi. Data masih
contoh, belum ada backend, belum deploy, tanpa layanan berbayar.
Rencana teknis lengkap: [`docs/rencana-teknis.md`](docs/rencana-teknis.md).

## Menjalankan lokal

Syarat: Node.js 20+ dan npm.

```bash
npm install
npm run dev
```

Lalu buka alamat yang ditampilkan Vite (biasanya http://localhost:5173).

Build produksi (hasil statis di `dist/`):

```bash
npm run build
npm run preview
```

## Isi scaffold

- Dashboard ringkasan satu pernikahan contoh (mempelai, akad & resepsi).
- Modul Tamu & Undangan (pencarian + status undangan).
- Modul Anggaran (rencana vs terealisasi + progress).
- Modul Vendor (kontrak + status survei/DP/lunas).
- Modul Rundown hari-H (akad sampai resepsi).
- Modul Checklist persiapan (bisa dicentang, belum tersimpan).
- Modul Tenaga Rewang (peran & shift).

Stack: React 19 + TypeScript + Vite, CSS biasa, data contoh di
`src/data/sample.ts`. Struktur folder dan alasan stack ada di
`docs/rencana-teknis.md`.

## Keputusan yang masih terbuka

- Backend: `localStorage` saja, atau Supabase/Firebase free tier?
- Satu pernikahan per akun, atau bisa mengelola beberapa pernikahan?
- Login di MVP atau tanpa akun dulu?
- Undangan digital + RSVP publik masuk MVP atau menyusul?
- Pengingat WhatsApp manual (`wa.me`) atau API berbayar?
- Hosting & domain (gratisan vs domain sendiri yang berbayar).
- Arah visual final mengikuti konsep desain (DE-002).
- Akad & resepsi satu rangkaian, atau perlu sesi terpisah (mis. ngunduh mantu)?

## Aturan repo

Kerja di branch masing-masing agen (`jaino/hajatanos-mvp` untuk scaffold
ini). Jangan commit langsung ke `main`, jangan merge sendiri —
koordinator yang merge setelah persetujuan Founder.
