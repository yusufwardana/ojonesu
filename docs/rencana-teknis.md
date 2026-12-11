# HajatanOS — Rencana Teknis MVP

Status: scaffold awal (tugas hub CO-002, branch `jaino/hajatanos-mvp`).
Belum ada backend, belum deploy, semua data masih contoh.
Update koordinator 2026-12-11: HajatanOS difokuskan khusus pernikahan
saja, pembagian tugas tim disetujui, dan tidak ada tahap pilot —
langsung eksekusi.

## Tujuan MVP

Platform all-in-one khusus untuk mengatur pernikahan (bukan semua jenis
acara) dalam satu tempat, supaya mempelai dan keluarga tidak tercecer di
catatan, spreadsheet, dan chat terpisah. Model data berpusat pada
pernikahan: mempelai pria & wanita, akad, dan resepsi — tidak ada
abstraksi jenis acara. Modul inti:

1. **Tamu & undangan** — daftar tamu per kelompok, jumlah orang, status
   undangan (belum dikirim / terkirim / konfirmasi / tidak hadir).
2. **Anggaran** — rencana vs terealisasi per kategori, sisa anggaran.
3. **Vendor** — kategori, kontak, nilai kontrak, status (survei / DP / lunas).
4. **Rundown** — urutan kegiatan hari-H, jam, penanggung jawab.
5. **Checklist** — tugas persiapan per fase (3 bulan / 1 bulan / 1 minggu / hari-H).
6. **Tenaga rewang** — nama, peran, shift, kontak.

## Stack (gratis, tanpa layanan berbayar)

| Lapisan | Pilihan | Alasan |
|---|---|---|
| Bahasa | TypeScript | Tipe data modul jelas sejak awal, mengurangi bug saat data mulai nyata. |
| UI | React 19 | Komponen per modul, ekosistem besar, mudah dicari contohnya. |
| Build/dev | Vite 6 | Dev server cepat, build statis sederhana. |
| Styling | CSS biasa (`src/styles.css`) | Nol dependensi tambahan; ganti ke design system setelah arah visual Marpuah (DE-002) disetujui. |
| Data (sekarang) | Data contoh statis (`src/data/sample.ts`) | Scaffold bisa didemokan tanpa backend/akun apa pun. |
| Data (langkah berikut) | `localStorage` dulu, backend kemudian | Langsung eksekusi tanpa tahap pilot: CRUD lokal dulu supaya bisa dipakai 1 pasangan tanpa biaya, lalu backend. |
| Hosting (nanti) | Belum diputuskan | Kandidat gratis: GitHub Pages / Cloudflare Pages / Vercel free tier — perlu persetujuan Founder, tidak deploy di tugas ini. |

Tidak ada dependensi berbayar, tidak ada API key, tidak ada layanan eksternal
di scaffold ini.

## Struktur folder

```text
.
├── index.html              # pintu masuk Vite
├── package.json
├── vite.config.ts
├── tsconfig.json
├── README.md               # cara menjalankan + keputusan terbuka
├── docs/
│   └── rencana-teknis.md   # dokumen ini
└── src/
    ├── main.tsx            # bootstrap React
    ├── App.tsx             # shell: header, navigasi modul, dashboard ringkasan
    ├── styles.css          # styling global sementara
    ├── types.ts            # tipe data semua modul
    ├── data/
    │   └── sample.ts       # data contoh + formatRupiah
    └── modules/
        ├── Tamu.tsx        # cari tamu, status undangan
        ├── Anggaran.tsx    # rencana vs realisasi + progress
        ├── Vendor.tsx      # kartu vendor + status kontrak
        ├── Rundown.tsx     # timeline hari-H
        ├── Checklist.tsx   # centang tugas (belum tersimpan)
        └── Rewang.tsx      # peran & shift rewang
```

Aturan main: satu modul = satu file di `src/modules/`, tipe datanya di
`src/types.ts`, data contohnya di `src/data/sample.ts`. Komponen bersama
baru dibuat di `src/components/` bila benar-benar dipakai ≥2 modul.

## Model data awal

Lihat `src/types.ts`: `Pernikahan` (mempelai pria & wanita, akad, resepsi), `Tamu`, `AnggaranItem`, `Vendor`,
`RundownItem`, `ChecklistItem`, `Rewang`. Semua entitas punya `id` string
supaya nanti mudah dipindah ke database tanpa mengubah UI.

## Tahapan berikutnya (langsung eksekusi, tanpa pilot)

Pembagian tugas tim sudah disetujui; tidak ada tahap pilot/validasi
terpisah. Urutan eksekusi:

1. **CRUD lokal** — CRUD data pernikahan/tamu/anggaran/vendor/checklist/
   rewang + simpan ke `localStorage`; ekspor/impor JSON agar data tidak
   hilang. Selaraskan tampilan dengan desain DE-002 saat masuk.
2. **Backend** — kandidat gratis: Supabase free tier (Postgres + auth).
   Keputusan backend mengubah arsitektur, jadi pilihan finalnya tetap
   perlu keputusan Founder/koordinator sebelum dibangun.
3. **Undangan digital & RSVP publik** — halaman undangan per pernikahan +
   form konfirmasi; butuh backend dan keputusan soal WhatsApp (manual vs
   API berbayar — API resmi WhatsApp umumnya berbayar, harus disebut
   berbayar).
4. **PWA/offline** — berguna di lokasi resepsi dengan sinyal lemah.

## Keputusan teknis yang masih terbuka

- Backend: tetap lokal (`localStorage`) atau Supabase/Firebase free tier?
- Satu pernikahan per akun, atau bisa mengelola beberapa pernikahan?
- Login diperlukan di MVP, atau tanpa akun dulu?
- Undangan: cukup daftar tamu, atau langsung undangan digital + RSVP?
- Akad & resepsi selalu satu rangkaian, atau perlu sesi terpisah (mis. ngunduh mantu)?
- Pengingat WhatsApp: manual (link `wa.me`) atau API berbayar?
- Hosting & domain: gratisan dulu atau domain sendiri (berbayar)?
- Target perangkat utama: HP (mobile-first) — scaffold ini responsif dasar,
  perlu dicek ulang setelah desain DE-002 masuk.

## Batasan scaffold ini

- Data contoh, perubahan (mis. centang checklist) hilang saat refresh.
- Belum ada CRUD, login, backend, deploy, atau tes otomatis.
- Styling sementara, bukan identitas visual final.
