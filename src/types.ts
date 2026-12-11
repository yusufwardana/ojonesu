export type ModuleId =
  | 'dashboard'
  | 'tamu'
  | 'anggaran'
  | 'vendor'
  | 'rundown'
  | 'checklist'
  | 'rewang';

/**
 * HajatanOS difokuskan khusus pernikahan saja, bukan semua jenis acara
 * (update koordinator untuk CO-002, 2026-12-11). Karena itu tidak ada
 * tipe jenis acara: satu-satunya acara yang dikelola adalah pernikahan,
 * dengan prosesi akad dan resepsi.
 */
export interface Pernikahan {
  nama: string;
  mempelaiPria: string;
  mempelaiWanita: string;
  tanggalAkad: string;
  lokasiAkad: string;
  tanggalResepsi: string;
  lokasiResepsi: string;
  targetTamu: number;
}

export type StatusUndangan = 'belum-dikirim' | 'terkirim' | 'konfirmasi' | 'tidak-hadir';

export interface Tamu {
  id: string;
  nama: string;
  kelompok: string;
  jumlahOrang: number;
  status: StatusUndangan;
}

export interface AnggaranItem {
  id: string;
  kategori: string;
  nama: string;
  rencana: number;
  terealisasi: number;
}

export type StatusVendor = 'survei' | 'dp' | 'lunas' | 'selesai';

export interface Vendor {
  id: string;
  kategori: string;
  nama: string;
  kontak: string;
  nilaiKontrak: number;
  status: StatusVendor;
}

export interface RundownItem {
  id: string;
  waktu: string;
  kegiatan: string;
  penanggungJawab: string;
  catatan?: string;
}

export interface ChecklistItem {
  id: string;
  fase: string;
  tugas: string;
  selesai: boolean;
}

export interface Rewang {
  id: string;
  nama: string;
  peran: string;
  shift: string;
  kontak: string;
}
