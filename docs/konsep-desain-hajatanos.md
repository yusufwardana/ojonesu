# HajatanOS — Konsep Desain Produk dan Copy Antarmuka

- Tugas: DE-002 (wilayah: desain)
- Penulis: Marpuah (Konten)
- Status: draf konsep, menunggu persetujuan Founder
- Catatan: ini konsep desain produk, bukan landing page. Belum ada yang diposting atau dipublikasikan.

HajatanOS adalah platform all-in-one untuk mengatur pernikahan: tamu/undangan,
anggaran, vendor, rundown, checklist, dan tenaga rewang dalam satu tempat.
Dokumen ini mengusulkan arah visual, daftar layar utama, alur pengguna, dan
copy antarmuka Bahasa Indonesia yang singkat untuk pengguna awam.

**Cakupan acara (arahan terbaru koordinator, 11 Des 2026): HajatanOS
difokuskan khusus pernikahan saja, bukan semua jenis acara.** Pembagian
tugas tim disetujui dan tidak ada tahap pilot — langsung eksekusi. Karena
itu menu, copy, modul, usulan tugas, pos anggaran, dan jadwal di dokumen
ini memakai bahasa dan alur khas pernikahan (mempelai, akad, resepsi,
dan rangkaian acara terkait yang bisa diubah/dihapus pengguna), bukan
template umum untuk khitanan, syukuran, aqiqah, atau acara lain.

Asumsi yang masih perlu dipastikan Founder/koordinator ada di bagian 9.
Selama belum dipastikan, asumsi itu jangan dianggap keputusan final.

## 1. Prinsip desain

1. **Mudah untuk orang awam.** Pengguna mungkin baru pertama kali mengatur
   pernikahan dan tidak terbiasa aplikasi rumit. Satu layar, satu tujuan utama.
   Tombol utama selalu jelas dan besar.
2. **Bahasa sehari-hari.** Pakai kata yang dipakai di kampung dan keluarga:
   "tamu", "rewang", "rundown" dijelaskan sebagai "jadwal acara", "vendor"
   dijelaskan sebagai "penyedia jasa". Hindari istilah teknis.
3. **Gotong royong terasa.** Hajatan dikerjakan bersama. Desain menonjolkan
   siapa mengerjakan apa, bukan hanya daftar data.
4. **Mobile-first.** Layar utama dirancang untuk HP. Versi layar lebar memakai
   isi yang sama dengan tata letak lebih longgar, bukan fitur berbeda.
5. **Tenang, tidak ramai.** Warna hangat khas perayaan, tapi ruang kosong
   cukup. Informasi penting (tanggal, sisa anggaran, tugas belum selesai)
   selalu terlihat tanpa harus mencari.
6. **Tidak mengarang.** Aplikasi tidak menampilkan angka, janji, atau
   testimoni yang belum terbukti. Semua angka berasal dari data pengguna.

### Pengguna utama (asumsi, perlu divalidasi)

- **Mempelai dan keluarga** — membuat acara pernikahan, mengatur anggaran dan tamu.
- **Panitia** — keluarga atau tetangga yang membantu; mengerjakan checklist
  dan jadwal.
- **Tenaga rewang** — melihat tugas dan jadwal jaganya sendiri, sesederhana
  mungkin.
- **Vendor** — menerima pesanan dan jadwal; di tahap awal cukup dicatat oleh
  tuan rumah, belum tentu punya akun sendiri.

## 2. Arah visual dan identitas

### 2.1 Karakter merek

Hangat, meriah, dan bisa dipercaya. Seperti tenda hajatan yang rapi:
berwarna, tapi semua orang tahu harus ke mana. Bukan gaya korporat yang
kaku, bukan pula gaya pesta yang berisik.

Nama "HajatanOS" ditulis apa adanya. Tagline belum diusulkan di dokumen ini;
itu keputusan Founder.

### 2.2 Warna

Palet terinspirasi warna hajatan Indonesia: merah bata, kunyit, hijau daun,
dan krem alas.

| Peran | Nama | Hex | Pemakaian |
|---|---|---|---|
| Utama | Merah Bata | `#B5442C` | Tombol utama, penanda aktif, aksen logo |
| Pendamping | Kunyit | `#E9A13B` | Sorotan, lencana, ilustrasi |
| Pendamping | Hijau Daun | `#3E7C4F` | Status selesai/berhasil, aksen rewang |
| Latar | Krem | `#FFF8EF` | Latar halaman |
| Permukaan | Putih Hangat | `#FFFFFF` | Kartu dan formulir |
| Teks utama | Cokelat Tua | `#2E211C` | Judul dan isi |
| Teks pendamping | Cokelat Abu | `#7A6A61` | Keterangan kecil |
| Garis | Krem Gelap | `#EADBC8` | Pembatas, tepi kartu |
| Peringatan | Merah Tua | `#9E2B25` | Hapus, lewat anggaran, kesalahan |
| Info | Biru Tenang | `#33658A` | Pemberitahuan netral |

Aturan pakai:

- Merah Bata hanya untuk aksi utama dan penanda penting, supaya mata tahu
  harus menekan apa.
- Hijau Daun hanya untuk "selesai/aman", merah tua hanya untuk "bahaya/
  perlu perhatian". Jangan memakai warna status untuk hiasan.
- Teks di atas Krem dan Putih Hangat memakai Cokelat Tua agar kontrasnya
  cukup untuk dibaca di luar ruangan.
- Warna modul (opsional, untuk ikon menu): Tamu = Kunyit, Anggaran = Hijau
  Daun, Vendor = Biru Tenang, Jadwal = Merah Bata, Tugas = Kunyit gelap,
  Rewang = Hijau Daun. Warna modul tidak menggantikan warna status.

### 2.3 Tipografi

- **Utama: Plus Jakarta Sans** (atau font sans sejenis yang mendukung Bahasa
  Indonesia dengan baik). Bentuknya ramah, terbaca di ukuran kecil, dan
  namanya dekat dengan pengguna Indonesia.
- Judul layar: tebal, besar, satu baris bila bisa.
- Isi: ukuran dasar yang nyaman di HP (sekitar 16px), jarak baris longgar.
- Angka uang dan tanggal memakai angka yang lebarnya sama (tabular) agar
  daftar anggaran rapi.
- Hindari huruf kapital semua kecuali label kecil. Hindari miring untuk
  informasi penting.

### 2.4 Logo dan ikon

- Usulan logo: tulisan "HajatanOS" dengan tanda sederhana di kirinya,
  misalnya bentuk tenda/lengkung janur yang digambar dengan garis tebal
  membulat. Satu warna (Merah Bata) di latar krem, atau krem di latar
  Merah Bata. Harus tetap terbaca sebagai ikon aplikasi kecil.
- Ikon antarmuka: garis tebal, ujung membulat, gaya satu keluarga (misalnya
  Lucide atau sejenis). Setiap menu punya ikon + tulisan; jangan ikon saja,
  karena pengguna awam mengandalkan tulisan.
- Ikon modul: Tamu = orang/undangan, Anggaran = dompet, Vendor = toko/jasa,
  Jadwal = jam, Tugas = centang dalam kotak, Rewang = tangan membantu/
  kelompok orang.

### 2.5 Ilustrasi dan foto

- Ilustrasi datar (flat) dengan warna palet di atas, tokoh beragam usia
  dengan pakaian sehari-hari Indonesia. Dipakai di layar kosong dan layar
  sambutan, bukan menghiasi setiap layar.
- Adegan yang diusulkan: keluarga menyiapkan tenda, rewang memasak bersama,
  tamu datang bersalaman, panitia memeriksa daftar.
- Foto asli hanya bila ada izin dari pemilik foto. Jangan memakai foto stok
  yang mengesankan acara tertentu pernah memakai HajatanOS.

### 2.6 Komponen dan token dasar

- Sudut membulat sedang pada kartu dan tombol (kesan ramah), bayangan sangat
  tipis atau tanpa bayangan; pemisah memakai garis Krem Gelap.
- Tombol utama: latar Merah Bata, tulisan putih, tinggi cukup untuk jempol.
- Tombol pendamping: garis tepi Cokelat Abu, latar putih.
- Kartu ringkasan di Beranda: satu angka besar + satu keterangan kecil +
  satu tombol lanjut.
- Lencana status: "Belum", "Sedang jalan", "Selesai", "Perlu perhatian",
  dengan warna sesuai aturan status.
- Formulir: label selalu di atas isian (bukan hanya placeholder), contoh
  isian ditulis kecil di bawah label, pesan salah muncul di dekat isian.

## 3. Struktur menu

Navigasi bawah di HP (lima menu, selalu terlihat):

1. **Beranda** — ringkasan acara terdekat.
2. **Tamu** — daftar tamu dan undangan.
3. **Anggaran** — rencana dan pengeluaran.
4. **Tugas** — checklist persiapan.
5. **Lainnya** — Vendor, Jadwal Acara, Rewang, Pengaturan.

Di layar lebar, menu yang sama menjadi menu samping dengan semua modul
terlihat: Beranda, Tamu, Anggaran, Vendor, Jadwal Acara, Tugas, Rewang,
Pengaturan.

Nama menu sengaja pendek dan memakai kata yang sudah dikenal. "Rundown"
ditulis "Jadwal Acara"; kata "rundown" boleh muncul sebagai keterangan kecil
bagi yang terbiasa.

## 4. Daftar layar utama

### 4.1 Awal

| Layar | Isi utama |
|---|---|
| Sambutan | Logo, satu kalimat penjelasan, tombol "Mulai" dan "Saya sudah punya akun" |
| Masuk / Daftar | Nomor HP atau email, kode masuk; tanpa kata sandi rumit bila memungkinkan |
| Daftar acara saya | Kartu acara (nama, tanggal, tempat, hitung mundur), tombol "Buat acara pernikahan" |
| Buat acara pernikahan | Nama kedua mempelai, tanggal dan tempat akad, tanggal dan tempat resepsi (bila berbeda), perkiraan tamu; bisa disimpan sebagai draf. Tidak ada pilihan jenis acara — alurnya langsung khas pernikahan |

### 4.2 Beranda acara

| Layar | Isi utama |
|---|---|
| Beranda | Hitung mundur hari-H, ringkasan tamu/anggaran/tugas, tugas terdekat, tombol cepat "Tambah tamu", "Catat pengeluaran", "Tambah tugas" |
| Pengaturan acara | Nama, tanggal, tempat, siapa saja yang boleh membantu mengatur, arsip acara |

### 4.3 Tamu dan undangan

| Layar | Isi utama |
|---|---|
| Daftar tamu | Cari nama, saring per kelompok (keluarga mempelai pria, keluarga mempelai wanita, tetangga, teman, rekan kerja), status undangan |
| Tambah / ubah tamu | Nama, kelompok, jumlah orang, nomor HP, catatan (mis. "bawa anak") |
| Undangan | Pratinjau undangan digital sederhana, tombol kirim/bagikan, daftar siapa sudah menerima |
| Konfirmasi hadir (RSVP) | Ringkasan hadir / belum menjawab / berhalangan; halaman sederhana untuk tamu menjawab tanpa akun; undangan dan tautan RSVP bisa dibagikan lewat WhatsApp |
| Buku tamu hari-H | Tandai tamu datang, cari nama cepat, hitung tamu hadir |

### 4.4 Anggaran

| Layar | Isi utama |
|---|---|
| Ringkasan anggaran | Total rencana, sudah keluar, sisa; peringatan bila melewati rencana |
| Daftar pos anggaran | Per pos: rencana vs terpakai (konsumsi/katering, dekorasi, busana dan rias, dokumentasi, tenda dan tempat, undangan dan suvenir, lain-lain) |
| Catat pengeluaran | Jumlah, pos, tanggal, catatan, foto nota (opsional) |
| Pemasukan / sumbangan | Catatan sumbangan keluarga bila tuan rumah ingin mencatatnya; sifatnya pribadi |

### 4.5 Vendor (penyedia jasa)

| Layar | Isi utama |
|---|---|
| Daftar vendor | Nama jasa, jenis (katering, dekorasi, rias/MUA, busana, foto/video, musik/hiburan, tenda/tempat, wedding organizer, lain-lain), status pemesanan |
| Detail vendor | Kontak, harga disepakati, uang muka, sisa pembayaran, tanggal dan jam datang, catatan |
| Pengingat pembayaran | Daftar pembayaran yang mendekati jatuh tempo |

### 4.6 Jadwal acara (rundown)

| Layar | Isi utama |
|---|---|
| Jadwal hari-H | Urutan acara per jam — misalnya akad, temu/sungkeman, resepsi, foto bersama — dengan penanggung jawab tiap bagian; semua bisa diubah/dihapus |
| Tambah / ubah jadwal | Jam mulai, kegiatan, tempat, penanggung jawab, catatan |
| Tampilan hari-H | Mode layar besar dan sederhana: acara sekarang, acara berikutnya, tombol "Selesai, lanjut" |

### 4.7 Tugas (checklist)

| Layar | Isi utama |
|---|---|
| Daftar tugas | Kelompok waktu: jauh hari, seminggu sebelum, sehari sebelum, hari-H, sesudah acara |
| Detail tugas | Judul, keterangan, penanggung jawab, tenggat, status |
| Usulan tugas awal | Daftar contoh khas pernikahan yang bisa dipilih saat acara dibuat (mis. tentukan tanggal dan tempat, pesan vendor utama, susun daftar tamu, kirim undangan, fitting busana, gladi bersih), semuanya bisa diubah/dihapus |

### 4.8 Rewang

| Layar | Isi utama |
|---|---|
| Daftar rewang | Nama, peran (dapur, tenda, parkir, terima tamu, sinoman, lain-lain), jadwal jaga |
| Tambah / ubah rewang | Nama, peran, hari dan jam jaga, nomor HP, catatan |
| Jadwal jaga | Tampilan per hari: siapa jaga apa dan jam berapa; bisa dibagikan sebagai gambar/teks |
| Ucapan terima kasih | Daftar rewang untuk dibantu mengucapkan terima kasih sesudah acara (teks disiapkan, pengiriman atas persetujuan tuan rumah) |

### 4.9 Lainnya

| Layar | Isi utama |
|---|---|
| Pengaturan akun | Nama, nomor HP/email, keluar |
| Bantuan | Pertanyaan umum berbahasa sederhana, cara menghubungi bantuan |
| Pemberitahuan | Pengingat tugas, pembayaran, dan jadwal yang akan datang |

## 5. Alur pengguna

### 5.1 Membuat acara pertama kali

1. Sambutan → "Mulai".
2. Masuk/daftar dengan nomor HP atau email.
3. "Buat acara pernikahan" → isi nama kedua mempelai, tanggal dan tempat
   akad/resepsi, perkiraan jumlah tamu. Rincian lain boleh menyusul.
4. Aplikasi menawarkan usulan tugas awal dan pos anggaran awal. Pengguna
   memilih yang perlu; sisanya tidak dimasukkan.
5. Masuk ke Beranda dengan hitung mundur dan tiga langkah pertama yang
   disarankan: tambah tamu, susun anggaran, bagi tugas.

### 5.2 Persiapan (minggu-minggu sebelum hari-H)

1. Tamu ditambah sedikit demi sedikit, dikelompokkan, lalu undangan dikirim.
2. Anggaran disusun per pos; setiap pengeluaran dicatat saat terjadi.
3. Vendor dicatat beserta uang muka dan sisa pembayaran; pengingat muncul
   sebelum jatuh tempo.
4. Tugas dibagi ke panitia dan rewang; tiap orang melihat tugasnya sendiri.
5. Beranda selalu menjawab tiga pertanyaan: berapa hari lagi, uang tersisa
   berapa, tugas apa yang belum selesai.

### 5.3 Menjelang hari-H

1. Konfirmasi hadir diringkas untuk memperkirakan konsumsi dan tempat duduk.
2. Jadwal acara disusun dan dibagikan ke panitia.
3. Jadwal jaga rewang dibagikan; perubahan terakhir ditandai jelas.

### 5.4 Hari-H

1. Mode hari-H: jadwal sekarang dan berikutnya tampil besar.
2. Buku tamu menandai kedatangan dengan pencarian nama yang cepat.
3. Panitia menandai tugas selesai dari HP masing-masing; Beranda tuan rumah
   ikut berubah.

### 5.5 Sesudah acara

1. Sisa pembayaran vendor ditandai lunas.
2. Ringkasan akhir: tamu hadir, total pengeluaran per pos.
3. Ucapan terima kasih untuk rewang dan vendor disiapkan; tuan rumah yang
   memutuskan mengirim atau tidak.
4. Acara diarsipkan; datanya tetap bisa dibuka, tidak mengganggu acara baru.

## 6. Copy antarmuka

Nada: hangat, singkat, seperti dibantu tetangga yang rapi. Satu kalimat
pendek lebih baik daripada satu paragraf. Hindari kata "dashboard",
"manajemen", "optimalkan", dan singkatan yang tidak dikenal.

### 6.1 Nama menu dan tombol utama

| Tempat | Teks |
|---|---|
| Menu | Beranda · Tamu · Anggaran · Vendor · Jadwal Acara · Tugas · Rewang · Pengaturan |
| Tombol awal | Mulai · Saya sudah punya akun · Buat acara pernikahan |
| Tombol umum | Simpan · Batal · Tambah · Ubah · Hapus · Kembali · Lanjut · Selesai |
| Tamu | Tambah tamu · Kirim undangan · Tandai sudah datang |
| Anggaran | Catat pengeluaran · Tambah pos anggaran |
| Vendor | Tambah vendor · Tandai sudah dibayar |
| Jadwal | Tambah jadwal · Bagikan jadwal |
| Tugas | Tambah tugas · Tandai selesai |
| Rewang | Tambah rewang · Bagikan jadwal jaga |

### 6.2 Teks layar sambutan dan Beranda

- Sambutan: "Atur pernikahan tanpa pusing. Tamu, anggaran, vendor, jadwal,
  tugas, dan rewang — semua tercatat di satu tempat."
- Hitung mundur: "12 hari lagi menuju hari-H" (angka dari tanggal acara
  pengguna).
- Sapaan Beranda: "Halo, [nama]. Ini ringkasan acara [nama acara]."
- Tugas terdekat: "Yang perlu dikerjakan berikutnya:"

### 6.3 Teks kosong (empty state)

Setiap layar kosong menjelaskan keadaan dan menawarkan satu langkah pertama.
Tidak ada layar kosong yang hanya bertuliskan "Tidak ada data".

| Layar | Judul | Keterangan | Tombol |
|---|---|---|---|
| Daftar acara | Belum ada acara | Mulai atur pernikahan Anda dari sini. | Buat acara pernikahan |
| Tamu | Belum ada tamu | Tambahkan nama tamu satu per satu, atau mulai dari keluarga terdekat dulu. | Tambah tamu |
| Undangan | Undangan belum dikirim | Setelah daftar tamu siap, undangan bisa dikirim dari sini. | Lihat daftar tamu |
| Konfirmasi hadir | Belum ada jawaban | Jawaban tamu akan muncul di sini setelah undangan dikirim. | — |
| Anggaran | Anggaran belum disusun | Mulai dari pos terbesar, biasanya konsumsi dan tenda. | Tambah pos anggaran |
| Pengeluaran | Belum ada pengeluaran | Setiap uang keluar, catat di sini supaya tidak lupa. | Catat pengeluaran |
| Vendor | Belum ada vendor | Catat penyedia jasa yang sudah dipesan, misalnya katering atau tenda. | Tambah vendor |
| Jadwal Acara | Jadwal belum dibuat | Susun urutan acara hari-H supaya semua tahu gilirannya. | Tambah jadwal |
| Tugas | Belum ada tugas | Pakai usulan tugas dari kami, lalu ubah sesuai kebutuhan. | Lihat usulan tugas |
| Rewang | Belum ada rewang | Tambahkan tetangga dan keluarga yang membantu, beserta jadwal jaganya. | Tambah rewang |
| Pemberitahuan | Tidak ada pemberitahuan | Pengingat tugas dan pembayaran akan muncul di sini. | — |
| Hasil pencarian | Nama tidak ditemukan | Periksa ejaannya, atau tambahkan sebagai tamu baru. | Tambah tamu |

### 6.4 Pesan berhasil, peringatan, dan kesalahan

- Berhasil simpan: "Tersimpan."
- Tamu ditambah: "Tamu ditambahkan."
- Pengeluaran dicatat: "Pengeluaran tercatat. Sisa anggaran diperbarui."
- Melewati anggaran: "Pos ini sudah melewati rencana. Tidak apa-apa, yang
  penting tercatat — rencana bisa diubah kapan saja."
- Pembayaran dekat: "Sisa pembayaran [vendor] jatuh tempo besok."
- Tugas lewat tenggat: "Tugas ini melewati tenggat. Mau ubah tanggalnya?"
- Konfirmasi hapus: "Hapus [nama]? Data yang dihapus tidak bisa kembali."
  Tombol: "Ya, hapus" dan "Batal".
- Gagal menyimpan (jaringan): "Belum tersimpan. Periksa internet Anda, lalu
  coba lagi. Isian Anda tidak hilang."
- Isian belum lengkap: "Masih ada yang kosong: [nama isian]."
- Tanggal sudah lewat: "Tanggal ini sudah lewat. Periksa lagi, ya."

### 6.5 Contoh teks undangan dan pengingat (draf, perlu persetujuan)

- Undangan: "Assalamu'alaikum. Dengan hormat, kami mengundang Bapak/Ibu/
  Saudara/i [nama] untuk hadir pada pernikahan [nama mempelai], [hari,
  tanggal], pukul [jam], di [tempat]. Kehadiran Anda sangat berarti bagi
  kami. Mohon konfirmasi melalui tautan ini. Terima kasih."
- Pengingat tugas untuk panitia: "Pengingat: tugas '[judul]' tenggatnya
  [tanggal]. Buka HajatanOS untuk melihat rinciannya."
- Pengingat jaga rewang: "Besok Anda jaga [peran] pukul [jam]. Terima kasih
  sudah membantu."
- Ucapan terima kasih: "Terima kasih banyak sudah membantu acara kami.
  Semoga kebaikannya dibalas berlipat."

Catatan: teks undangan memakai salam Islam sebagai contoh karena umum di
pernikahan Indonesia; versi netral dan versi agama lain perlu disiapkan agar
tuan rumah bisa memilih. Tidak ada teks yang dikirim otomatis tanpa
persetujuan tuan rumah.

## 7. Aksesibilitas dan kemudahan

- Target sentuh besar; jarak antar tombol cukup agar tidak salah tekan.
- Kontras teks memenuhi kebutuhan baca di luar ruangan; status tidak
  dibedakan hanya dengan warna, selalu ada tulisan ("Selesai", "Belum").
- Ukuran huruf mengikuti pengaturan HP pengguna bila memungkinkan.
- Semua gambar ilustrasi bersifat hiasan; informasi tidak hanya ada di
  gambar.
- Formulir panjang dipecah per langkah dengan penanda "Langkah 1 dari 3".
- Bahasa utama Bahasa Indonesia sederhana. Bahasa daerah (mis. Jawa) bisa
  dipertimbangkan kemudian atas keputusan Founder.

## 8. Yang sengaja tidak ada di konsep ini

- Landing page dan materi promosi (bukan tugas ini).
- Harga, paket berbayar, dan janji hasil (belum ada keputusan Founder).
- Klaim jumlah pengguna atau testimoni (belum ada datanya).
- Jenis acara selain pernikahan (mis. khitanan, syukuran, aqiqah) dan
  template untuknya — di luar fokus yang diputuskan.
- Fitur di luar enam modul yang diminta, misalnya marketplace, pembayaran
  langsung ke vendor, atau aplikasi native terpisah. DP dan sisa pembayaran
  vendor cukup dicatat dan diingatkan, tidak diproses di dalam aplikasi.

## 9. Pertanyaan terbuka untuk Founder / koordinator

1. ~~Jenis hajatan utama~~ — sudah diputuskan koordinator 11 Des 2026:
   khusus pernikahan saja, bukan semua jenis acara. Pembagian tugas tim
   disetujui, tidak ada tahap pilot — langsung eksekusi. Usulan
   tugas/pos/jadwal dibuat khas pernikahan dan bisa diubah pengguna.
2. Platform pertama: aplikasi HP, web di HP, atau keduanya?
3. Vendor dan rewang perlu akun sendiri, atau cukup dicatat tuan rumah dulu?
4. Undangan digital: cukup tautan sederhana, atau perlu tampilan undangan
   bergambar seperti undangan daring pada umumnya?
5. Nama menu "Vendor" dipertahankan, atau diganti "Penyedia Jasa" agar lebih
   awam? Usulan dokumen ini: menu "Vendor" dengan keterangan "penyedia
   jasa" di layar kosong dan bantuan.
6. Palet Merah Bata–Kunyit–Hijau Daun disetujui, atau ada warna khas
   COSMICLABS yang harus dipakai?

## 10. Langkah berikutnya yang diusulkan

1. Founder/koordinator menanggapi pertanyaan bagian 9.
2. Marpuah membuat contoh tampilan (mockup) Beranda, Tamu, dan Anggaran
   berdasarkan konsep ini untuk ditinjau.
3. Copy final dan template usulan khas pernikahan disusun dan langsung
   dieksekusi bersama pembagian tugas tim yang sudah disetujui (tanpa
   tahap pilot), tetap berhenti di menunggu persetujuan Founder untuk
   hal yang akan dipublikasikan.

Dokumen ini berhenti di menunggu persetujuan. Tidak ada yang diposting ke
media sosial dan tidak ada keputusan final yang diambil sepihak.
