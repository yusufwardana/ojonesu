import { rewangContoh } from '../data/sample';

export default function Rewang() {
  return (
    <section>
      <h2>Tenaga Rewang</h2>
      <p className="muted">{rewangContoh.length} orang dengan peran &amp; shift contoh.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Nama</th><th>Peran</th><th>Shift</th><th>Kontak</th></tr>
          </thead>
          <tbody>
            {rewangContoh.map((w) => (
              <tr key={w.id}>
                <td>{w.nama}</td><td>{w.peran}</td><td>{w.shift}</td><td>{w.kontak}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
