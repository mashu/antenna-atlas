import type { Antenna } from '@/types';
import Diagram from './Diagram';
import { MissionTags } from './MissionTag';
import styles from './AntennaCard.module.css';

export default function AntennaCard({ a }: { a: Antenna }) {
  return (
    <article id={a.dia} className={styles.card}>
      <div className={styles.dia}>
        <Diagram dia={a.dia} title={a.name} />
        <div className={styles.tags}>
          <MissionTags missions={a.mission} />
        </div>
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{a.name}</h3>
        <p className={styles.alias}>{a.alias}</p>

        <dl className={styles.params}>
          {Object.entries(a.params).map(([k, v]) => (
            <div key={k} className={styles.param}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.pc}>
          <div className={styles.pros}>
            <h4>Strengths</h4>
            <ul>
              {a.pros.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>
          <div className={styles.cons}>
            <h4>Trade-offs</h4>
            <ul>
              {a.cons.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.use}>
          <p className={styles.useRow}>
            <span className={styles.useTag}>USE WHEN</span>
            {a.use}
          </p>
          <p className={styles.useRow}>
            <span className={`${styles.useTag} ${styles.no}`}>AVOID WHEN</span>
            {a.no}
          </p>
        </div>
      </div>
    </article>
  );
}
