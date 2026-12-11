import type {
  Pernikahan,
  AnggaranItem,
  ChecklistItem,
  Rewang,
  RundownItem,
  Tamu,
  Vendor,
} from '../types';

/**
 * Data contoh untuk scaffold MVP khusus pernikahan (update CO-002:
 * bukan semua jenis acara, tidak ada tahap pilot — langsung eksekusi).
 * Belum ada backend: semua data masih statis dan belum tersimpan.
 * Langkah berikutnya: CRUD + localStorage, lalu backend.
 */
export const pernikahanContoh: Pernikahan = {
  nama: 'Pernikahan Contoh Pria & Contoh Wanita',
  mempelaiPria: 'Contoh Pria',
  mempelaiWanita: 'Contoh Wanita',
  tanggalAkad: '2027-01-17',
  lokasiAkad: 'Solo Raya (contoh)',
  tanggalResepsi: '2027-01-17',
  lokasiResepsi: 'Gedung Contoh, Solo Raya',
  targetTamu: 300,
};

export const tamuContoh: Tamu[] = [
  { id: 't1', nama: 'Keluarga Besar A', kelompok: 'Keluarga', jumlahOrang: 12, status: 'konfirmasi' },
  { id: 't2', nama: 'Tetangga RT 01', kelompok: 'Tetangga', jumlahOrang: 40, status: 'terkirim' },
  { id: 't3', nama: 'Teman Kantor B', kelompok: 'Teman', jumlahOrang: 25, status: 'belum-dikirim' },
  { id: 't4', nama: 'Komunitas C', kelompok: 'Komunitas', jumlahOrang: 30, status: 'terkirim' },
  { id: 't5', nama: 'Keluarga Besar D', kelompok: 'Keluarga', jumlahOrang: 18, status: 'konfirmasi' },
];

export const anggaranContoh: AnggaranItem[] = [
  { id: 'a1', kategori: 'Konsumsi', nama: 'Katering / prasmanan', rencana: 25000000, terealisasi: 10000000 },
  { id: 'a2', kategori: 'Tempat', nama: 'Sewa gedung & kursi', rencana: 8000000, terealisasi: 8000000 },
  { id: 'a3', kategori: 'Dekorasi', nama: 'Dekorasi pelaminan', rencana: 7000000, terealisasi: 3500000 },
  { id: 'a4', kategori: 'Dokumentasi', nama: 'Foto & video', rencana: 5000000, terealisasi: 0 },
  { id: 'a5', kategori: 'Busana & Rias', nama: 'MUA & busana mempelai', rencana: 4000000, terealisasi: 1200000 },
  { id: 'a6', kategori: 'Mahar & Seserahan', nama: 'Mahar, seserahan, undangan & suvenir', rencana: 5000000, terealisasi: 0 },
];

export const vendorContoh: Vendor[] = [
  { id: 'v1', kategori: 'Katering', nama: 'Katering Contoh Rasa', kontak: '08xx-xxxx-0001', nilaiKontrak: 25000000, status: 'dp' },
  { id: 'v2', kategori: 'Dekorasi', nama: 'Dekor Contoh Indah', kontak: '08xx-xxxx-0002', nilaiKontrak: 7000000, status: 'dp' },
  { id: 'v3', kategori: 'Dokumentasi', nama: 'Studio Contoh', kontak: '08xx-xxxx-0003', nilaiKontrak: 5000000, status: 'survei' },
  { id: 'v4', kategori: 'Tempat', nama: 'Gedung Contoh', kontak: '08xx-xxxx-0004', nilaiKontrak: 8000000, status: 'lunas' },
  { id: 'v5', kategori: 'MUA & Busana', nama: 'MUA Contoh', kontak: '08xx-xxxx-0005', nilaiKontrak: 4000000, status: 'dp' },
];

export const rundownContoh: RundownItem[] = [
  { id: 'r1', waktu: '06.00', kegiatan: 'Persiapan & cek dekorasi', penanggungJawab: 'Koordinator lapangan' },
  { id: 'r2', waktu: '07.30', kegiatan: 'Akad nikah', penanggungJawab: 'Penghulu, wali & saksi' },
  { id: 'r3', waktu: '09.00', kegiatan: 'Resepsi dibuka, tamu diterima', penanggungJawab: 'Penerima tamu' },
  { id: 'r4', waktu: '11.30', kegiatan: 'Hiburan & foto bersama', penanggungJawab: 'MC' },
  { id: 'r5', waktu: '13.00', kegiatan: 'Penutup & beres-beres', penanggungJawab: 'Tim rewang' },
];

export const checklistContoh: ChecklistItem[] = [
  { id: 'c1', fase: '3 bulan sebelum', tugas: 'Tentukan tanggal akad & resepsi, lokasi, dan anggaran total', selesai: true },
  { id: 'c2', fase: '3 bulan sebelum', tugas: 'Susun daftar tamu awal', selesai: true },
  { id: 'c3', fase: '1 bulan sebelum', tugas: 'Kirim undangan & catat konfirmasi', selesai: false },
  { id: 'c4', fase: '1 bulan sebelum', tugas: 'Urus dokumen pernikahan, finalisasi vendor & pembayaran', selesai: false },
  { id: 'c5', fase: '1 minggu sebelum', tugas: 'Susun rundown & pembagian tugas rewang', selesai: false },
  { id: 'c6', fase: 'Hari-H', tugas: 'Cek mahar, konsumsi, dekorasi, dan dokumentasi', selesai: false },
];

export const rewangContoh: Rewang[] = [
  { id: 'w1', nama: 'Contoh A', peran: 'Koordinator lapangan', shift: '06.00–13.00', kontak: '08xx-xxxx-1001' },
  { id: 'w2', nama: 'Contoh B', peran: 'Penerima tamu', shift: '08.30–12.00', kontak: '08xx-xxxx-1002' },
  { id: 'w3', nama: 'Contoh C', peran: 'Dapur / konsumsi', shift: '05.00–12.00', kontak: '08xx-xxxx-1003' },
  { id: 'w4', nama: 'Contoh D', peran: 'Parkir & keamanan', shift: '07.00–13.00', kontak: '08xx-xxxx-1004' },
];

export function formatRupiah(nilai: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(nilai);
}
