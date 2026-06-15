import type { Antenna } from '@/types';
import { CATEGORY_DESC } from '@/data/categories';
import AntennaCard from './AntennaCard';
import styles from './AntennaGrid.module.css';

export default function AntennaGrid({ antennas }: { antennas: Antenna[] }) {
  if (antennas.length === 0) {
    return <p className={styles.empty}>No antennas match the current filters.</p>;
  }

  // Group by class, preserving class order.
  const groups = new Map<number, { cat: string; items: Antenna[] }>();
  for (const a of antennas) {
    if (!groups.has(a.catN)) groups.set(a.catN, { cat: a.cat, items: [] });
    groups.get(a.catN)!.items.push(a);
  }
  const ordered = [...groups.entries()].sort((x, y) => x[0] - y[0]);

  return (
    <>
      {ordered.map(([catN, { cat, items }]) => (
        <section key={catN} className={styles.group}>
          <div className={styles.head}>
            <span className={styles.num}>{String(catN).padStart(2, '0')}</span>
            <h2 className={styles.title}>{cat}</h2>
            <span className={styles.desc}>{CATEGORY_DESC[catN]}</span>
          </div>
          <div className={styles.grid}>
            {items.map((a) => (
              <AntennaCard key={a.dia} a={a} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
