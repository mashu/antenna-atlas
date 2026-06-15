'use client';

import { useMemo, useState } from 'react';
import type { Antenna, Geometry, MissionKey, Polarization, SortKey } from '@/types';
import { MISSION_MAP } from '@/data/missions';

/** Build the lower-cased text haystack for a single antenna. */
function haystack(a: Antenna): string {
  return [
    a.name,
    a.alias,
    a.cat,
    a.mission.map((m) => MISSION_MAP[m].label).join(' '),
    Object.values(a.params).join(' '),
    a.use,
    a.no,
  ]
    .join(' ')
    .toLowerCase();
}

/** The value used to sort a row for a given column. */
function sortValue(a: Antenna, key: SortKey): string | number {
  switch (key) {
    case 'eff':
      return a.eff;
    case 'mission':
      return a.mission.map((m) => MISSION_MAP[m].short).join(' ');
    case 'cat':
      return a.catN;
    default:
      return a[key];
  }
}

export interface AntennaFilters {
  filtered: Antenna[];
  query: string;
  setQuery: (q: string) => void;
  missions: MissionKey[];
  pols: Polarization[];
  geos: Geometry[];
  toggleMission: (m: MissionKey) => void;
  togglePol: (p: Polarization) => void;
  toggleGeo: (g: Geometry) => void;
  sortKey: SortKey | null;
  sortDir: 1 | -1;
  toggleSort: (key: SortKey) => void;
}

export function useAntennaFilters(antennas: Antenna[]): AntennaFilters {
  const [query, setQuery] = useState('');
  const [missions, setMissions] = useState<MissionKey[]>([]);
  const [pols, setPols] = useState<Polarization[]>([]);
  const [geos, setGeos] = useState<Geometry[]>([]);
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortDir, setSortDir] = useState<1 | -1>(1);

  function toggle<T>(value: T, list: T[], set: (next: T[]) => void) {
    set(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
  }

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 1 ? -1 : 1));
    } else {
      setSortKey(key);
      setSortDir(1);
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = antennas.filter((a) => {
      if (q && !haystack(a).includes(q)) return false;
      if (missions.length && !a.mission.some((m) => missions.includes(m))) return false;
      if (pols.length && !pols.includes(a.pol)) return false;
      if (geos.length && !geos.includes(a.geo)) return false;
      return true;
    });

    if (sortKey) {
      list = [...list].sort((x, y) => {
        const xv = sortValue(x, sortKey);
        const yv = sortValue(y, sortKey);
        if (typeof xv === 'number' && typeof yv === 'number') return (xv - yv) * sortDir;
        return String(xv).localeCompare(String(yv)) * sortDir;
      });
    }
    return list;
  }, [antennas, query, missions, pols, geos, sortKey, sortDir]);

  return {
    filtered,
    query,
    setQuery,
    missions,
    pols,
    geos,
    toggleMission: (m) => toggle(m, missions, setMissions),
    togglePol: (p) => toggle(p, pols, setPols),
    toggleGeo: (g) => toggle(g, geos, setGeos),
    sortKey,
    sortDir,
    toggleSort,
  };
}
