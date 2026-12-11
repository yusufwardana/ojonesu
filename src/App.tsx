import { useState } from 'react';
import {
  pernikahanContoh,
  anggaranContoh,
  checklistContoh,
  formatRupiah,
  rewangContoh,
  rundownContoh,
  tamuContoh,
  vendorContoh,
} from './data/sample';
import type { ModuleId } from './types';
import Anggaran from './modules/Anggaran';
import Checklist from './modules/Checklist';
import Rewang from './modules/Rewang';
import Rundown from './modules/Rundown';
import Tamu from './modules/Tamu';
import Vendor from './modules/Vendor';

const menu: { id: ModuleId; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'tamu', label: 'Tamu & Undangan' },
  { id: 'anggaran', label: 'Anggaran' },
  { id: 'vendor', label: 'Vendor' },
  { id: 'rundown', label: 'Rundown' },
  { id: 'checklist', label: 'Checklist' },
  { id: 'rewang', label: 'Rewang' },
];

function Dashboard({ buka }: { buka: (id: ModuleId) => void }) {
  const totalTamu = tamuContoh.reduce((s, t) => s + t.jumlahOrang, 0);
  const totalAnggaran = anggaranContoh.reduce((s, a) => s + a.rencana, 0);
  const checklistSelesai = checklistContoh.filter((c) => c.selesai).length;

  const ringkasan: { id: ModuleId; judul: string; nilai: string; keterangan: string }[] = [
    { id: 'tamu', judul: 'Tamu & Undangan', nilai: `${totalTamu} orang`, keterangan: `target ${pernikahanContoh.targetTamu} orang` },
    { id: 'anggaran', judul: 'Anggaran', nilai: formatRupiah(totalAnggaran), keterangan: 'total rencana' },
    { id: 'vendor', judul: 'Vendor', nilai: `${vendorContoh.length} vendor`, keterangan: 'tercatat' },
    { id: 'rundown', judul: 'Rundown', nilai: `${rundownContoh.length} kegiatan`, keterangan: 'hari-H' },
    { id: 'checklist', judul: 'Checklist', nilai: `${checklistSelesai}/${checklistContoh.length}`, keterangan: 'selesai' },
    { id: 'rewang', judul: 'Rewang', nilai: `${rewangContoh.length} orang`, keterangan: 'siap bertugas' },
  ];

  return (
    <section>
      <p className="eyebrow">Pernikahan · {pernikahanContoh.lokasiResepsi}</p>
      <h2>{pernikahanContoh.nama}</h2>
      <p className="muted">
        Akad {pernikahanContoh.tanggalAkad} di {pernikahanContoh.lokasiAkad}; resepsi{' '}
        {pernikahanContoh.tanggalResepsi} di {pernikahanContoh.lokasiResepsi}. Semua angka
        di bawah dari data contoh — belum ada backend dan belum tersimpan.
      </p>
      <div className="cards">
        {ringkasan.map((r) => (
          <button className="card card-button" key={r.id} onClick={() => buka(r.id)}>
            <p className="eyebrow">{r.judul}</p>
            <p className="big">{r.nilai}</p>
            <p className="muted">{r.keterangan}</p>
          </button>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [aktif, setAktif] = useState<ModuleId>('dashboard');

  return (
    <div className="layout">
      <header>
        <div>
          <h1>HajatanOS</h1>
          <p className="muted">Atur pernikahan dalam satu tempat — scaffold MVP</p>
        </div>
      </header>
      <nav aria-label="Modul HajatanOS">
        {menu.map((m) => (
          <button
            key={m.id}
            className={aktif === m.id ? 'active' : undefined}
            onClick={() => setAktif(m.id)}
          >
            {m.label}
          </button>
        ))}
      </nav>
      <main>
        {aktif === 'dashboard' && <Dashboard buka={setAktif} />}
        {aktif === 'tamu' && <Tamu />}
        {aktif === 'anggaran' && <Anggaran />}
        {aktif === 'vendor' && <Vendor />}
        {aktif === 'rundown' && <Rundown />}
        {aktif === 'checklist' && <Checklist />}
        {aktif === 'rewang' && <Rewang />}
      </main>
      <footer className="muted">
        Scaffold awal CO-002 · data contoh · tanpa backend · tanpa layanan berbayar
      </footer>
    </div>
  );
}
