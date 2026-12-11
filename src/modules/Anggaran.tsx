import { anggaranContoh, formatRupiah } from '../data/sample';

export default function Anggaran() {
  const totalRencana = anggaranContoh.reduce((s, a) => s + a.rencana, 0);
  const totalRealisasi = anggaranContoh.reduce((s, a) => s + a.terealisasi, 0);
  const persen = totalRencana ? Math.round((totalRealisasi / totalRencana) * 100) : 0;

  return (
    <section>
      <h2>Anggaran</h2>
      <p className="muted">
        Rencana {formatRupiah(totalRencana)} · terealisasi {formatRupiah(totalRealisasi)} ({persen}%)
      </p>
      <div className="progress" aria-label={`Realisasi anggaran ${persen} persen`}>
        <div style={{ width: `${Math.min(persen, 100)}%` }} />
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Kategori</th><th>Item</th><th>Rencana</th><th>Terealisasi</th><th>Sisa</th></tr>
          </thead>
          <tbody>
            {anggaranContoh.map((a) => (
              <tr key={a.id}>
                <td>{a.kategori}</td><td>{a.nama}</td>
                <td>{formatRupiah(a.rencana)}</td>
                <td>{formatRupiah(a.terealisasi)}</td>
                <td>{formatRupiah(a.rencana - a.terealisasi)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
