'use client';

import type { Geometry, MissionKey, Polarization } from '@/types';
import { MISSIONS } from '@/data/missions';
import FilterChips, { type ChipOption } from './FilterChips';
import styles from './Toolbar.module.css';

export type View = 'cards' | 'matrix';

interface Props {
  query: string;
  onQuery: (q: string) => void;
  view: View;
  onView: (v: View) => void;
  count: number;
  total: number;
  missions: MissionKey[];
  pols: Polarization[];
  geos: Geometry[];
  onToggleMission: (m: MissionKey) => void;
  onTogglePol: (p: Polarization) => void;
  onToggleGeo: (g: Geometry) => void;
}

const MISSION_OPTIONS: ChipOption<MissionKey>[] = MISSIONS.map((m) => ({
  value: m.key,
  label: m.label,
  color: m.color,
}));

const POL_OPTIONS: ChipOption<Polarization>[] = [
  { value: 'H', label: 'Horizontal' },
  { value: 'V', label: 'Vertical' },
  { value: 'M', label: 'Mixed' },
];

const GEO_OPTIONS: ChipOption<Geometry>[] = [
  { value: 'Horizontal', label: 'Horizontal' },
  { value: 'Vertical', label: 'Vertical' },
  { value: 'Loop', label: 'Loop' },
  { value: 'Traveling-wave', label: 'Traveling-wave' },
];

export default function Toolbar(props: Props) {
  const { query, onQuery, view, onView, count, total } = props;
  return (
    <div className={styles.toolbar}>
      <div className="wrap">
        <div className={styles.row}>
          <input
            className={styles.search}
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="search · e.g. delta, low-angle, portable, 49:1, NVIS…"
            aria-label="Search antennas"
          />
          <div className={styles.viewToggle} role="group" aria-label="View">
            <button
              type="button"
              className={view === 'cards' ? styles.on : ''}
              aria-pressed={view === 'cards'}
              onClick={() => onView('cards')}
            >
              Cards
            </button>
            <button
              type="button"
              className={view === 'matrix' ? styles.on : ''}
              aria-pressed={view === 'matrix'}
              onClick={() => onView('matrix')}
            >
              Matrix
            </button>
          </div>
        </div>

        <div className={styles.row} style={{ marginTop: 11 }}>
          <FilterChips
            label="Mission"
            options={MISSION_OPTIONS}
            active={props.missions}
            onToggle={props.onToggleMission}
          />
          <span className={styles.count}>
            {count} / {total} shown
          </span>
        </div>

        <div className={styles.row} style={{ marginTop: 9 }}>
          <FilterChips label="Polarization" options={POL_OPTIONS} active={props.pols} onToggle={props.onTogglePol} />
          <FilterChips label="Geometry" options={GEO_OPTIONS} active={props.geos} onToggle={props.onToggleGeo} />
        </div>
      </div>
    </div>
  );
}
