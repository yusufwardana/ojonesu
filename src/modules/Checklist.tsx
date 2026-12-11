import { useState } from 'react';
import { checklistContoh } from '../data/sample';

export default function Checklist() {
  const [items, setItems] = useState(checklistContoh);
  const selesai = items.filter((i) => i.selesai).length;

  return (
    <section>
      <h2>Checklist Persiapan</h2>
      <p className="muted">
        {selesai} dari {items.length} selesai. Centang di sini belum tersimpan (scaffold).
      </p>
      <ul className="checklist">
        {items.map((item) => (
          <li key={item.id}>
            <label>
              <input
                type="checkbox"
                checked={item.selesai}
                onChange={() =>
                  setItems((prev) =>
                    prev.map((i) => (i.id === item.id ? { ...i, selesai: !i.selesai } : i)),
                  )
                }
              />
              <span className={item.selesai ? 'done' : undefined}>{item.tugas}</span>
            </label>
            <span className="badge">{item.fase}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
