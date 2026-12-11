import { formatRupiah, vendorContoh } from '../data/sample';
import type { StatusVendor } from '../types';

const labelStatus: Record<StatusVendor, string> = {
  survei: 'Survei',
  dp: 'Sudah DP',
  lunas: 'Lunas',
  selesai: 'Selesai',
};

export default function Vendor() {
  return (
    <section>
      <h2>Vendor</h2>
      <p className="muted">{vendorContoh.length} vendor tercatat (data contoh)</p>
      <div className="cards">
        {vendorContoh.map((v) => (
          <article className="card" key={v.id}>
            <p className="eyebrow">{v.kategori}</p>
            <h3>{v.nama}</h3>
            <p className="muted">{v.kontak}</p>
            <p>{formatRupiah(v.nilaiKontrak)}</p>
            <span className="badge">{labelStatus[v.status]}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
