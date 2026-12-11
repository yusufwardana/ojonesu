import { rundownContoh } from '../data/sample';

export default function Rundown() {
  return (
    <section>
      <h2>Rundown Hari-H</h2>
      <p className="muted">Urutan kegiatan contoh — jam dan penanggung jawab bisa diubah nanti.</p>
      <ol className="timeline">
        {rundownContoh.map((r) => (
          <li key={r.id}>
            <strong>{r.waktu}</strong>
            <div>
              <p>{r.kegiatan}</p>
              <p className="muted">{r.penanggungJawab}</p>
              {r.catatan && <p className="muted">{r.catatan}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
