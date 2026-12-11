import { useMemo, useState } from 'react';
import { tamuContoh } from '../data/sample';
import type { StatusUndangan } from '../types';

const labelStatus: Record<StatusUndangan, string> = {
  'belum-dikirim': 'Belum dikirim',
  terkirim: 'Terkirim',
  konfirmasi: 'Konfirmasi hadir',
  'tidak-hadir': 'Tidak hadir',
};

export default function Tamu() {
  const [cari, setCari] = useState('');
  const daftar = useMemo(
    () =>
      tamuContoh.filter(
        (t) =>
          t.nama.toLowerCase().includes(cari.toLowerCase()) ||
          t.kelompok.toLowerCase().includes(cari.toLowerCase()),
      ),
    [cari],
  );
  const totalOrang = tamuContoh.reduce((s, t) => s + t.jumlahOrang, 0);
  const konfirmasi = tamuContoh
    .filter((t) => t.status === 'konfirmasi')
    .reduce((s, t) => s + t.jumlahOrang, 0);

  return (
    <section>
      <h2>Tamu &amp; Undangan</h2>
      <p className="muted">
        {totalOrang} orang terdaftar · {konfirmasi} sudah konfirmasi hadir (data contoh)
      </p>
      <input
        className="search"
        type="search"
        placeholder="Cari nama atau kelompok…"
        value={cari}
        onChange={(e) => setCari(e.target.value)}
      />
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Nama / kelompok</th><th>Kelompok</th><th>Jumlah</th><th>Status undangan</th></tr>
          </thead>
          <tbody>
            {daftar.map((t) => (
              <tr key={t.id}>
                <td>{t.nama}</td><td>{t.kelompok}</td><td>{t.jumlahOrang}</td>
                <td><span className="badge">{labelStatus[t.status]}</span></td>
              </tr>
            ))}
            {daftar.length === 0 && (
              <tr><td colSpan={4}>Tidak ada tamu yang cocok.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
