'use client';

import type { Antenna, SortKey } from '@/types';
import { MissionTags } from './MissionTag';
import EfficiencyBar from './EfficiencyBar';
import styles from './Matrix.module.css';

interface Props {
  antennas: Antenna[];
  sortKey: SortKey | null;
  sortDir: 1 | -1;
  onSort: (key: SortKey) => void;
  onJump: (id: string) => void;
}

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: 'name', label: 'Antenna' },
  { key: 'cat', label: 'Class' },
  { key: 'geo', label: 'Geometry' },
  { key: 'pol', label: 'Pol' },
  { key: 'takeoff', label: 'Takeoff' },
  { key: 'space', label: 'Footprint' },
  { key: 'bw', label: 'Bandwidth' },
  { key: 'eff', label: 'Eff' },
  { key: 'mission', label: 'Mission' },
];

const POL_LABEL: Record<string, string> = { H: 'HOR', V: 'VERT', M: 'MIX' };

/** Intentionally-lossy designs get a red efficiency bar. */
function isLossy(effL: string): boolean {
  return /RX|loss|%/i.test(effL);
}

export default function Matrix({ antennas, sortKey, sortDir, onSort, onJump }: Props) {
  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            {COLUMNS.map((c) => (
              <th
                key={c.key}
                className={sortKey === c.key ? styles.active : ''}
                onClick={() => onSort(c.key)}
                aria-sort={sortKey === c.key ? (sortDir === 1 ? 'ascending' : 'descending') : 'none'}
              >
                {c.label}
                <span className={styles.arrow}>{sortKey === c.key ? (sortDir === 1 ? '▲' : '▼') : '↕'}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {antennas.map((a) => (
            <tr key={a.dia}>
              <td>
                <button type="button" className={styles.jump} onClick={() => onJump(a.dia)}>
                  {a.name}
                </button>
                <span className={styles.alias}>{a.alias}</span>
              </td>
              <td className={styles.dim}>{a.cat}</td>
              <td>{a.geo}</td>
              <td>
                <span className={`${styles.pol} ${styles[a.pol]}`}>{POL_LABEL[a.pol]}</span>
              </td>
              <td className={styles.dim}>{a.takeoff}</td>
              <td className={styles.dim}>{a.space}</td>
              <td className={styles.dim}>{a.bw}</td>
              <td>
                <span className={styles.effCell}>
                  <EfficiencyBar value={a.eff} warn={isLossy(a.effL)} />
                  <span className={styles.effL}>{a.effL}</span>
                </span>
              </td>
              <td>
                <MissionTags missions={a.mission} />
              </td>
            </tr>
          ))}
          {antennas.length === 0 && (
            <tr>
              <td colSpan={COLUMNS.length} className={styles.empty}>
                No antennas match the current filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
