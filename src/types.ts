// Domain types for the antenna atlas.

export type MissionKey = 'dx' | 'reg' | 'nvis' | 'port' | 'multi' | 'gain' | 'rx';
export type Polarization = 'H' | 'V' | 'M';
export type Geometry = 'Horizontal' | 'Vertical' | 'Loop' | 'Traveling-wave';

/** A sortable column key used by the comparison matrix. */
export type SortKey =
  | 'name'
  | 'cat'
  | 'geo'
  | 'pol'
  | 'takeoff'
  | 'space'
  | 'bw'
  | 'eff'
  | 'mission';

export interface Antenna {
  /** Human-readable class, e.g. "Dipoles". */
  cat: string;
  /** Class order index (1..7), drives grouping + sort. */
  catN: number;
  name: string;
  /** Short descriptive subtitle. */
  alias: string;
  /** Key into the DIAGRAMS map. */
  dia: string;
  geo: Geometry;
  pol: Polarization;
  /** Short matrix-friendly takeoff description. */
  takeoff: string;
  /** Short footprint description. */
  space: string;
  /** Short bandwidth description. */
  bw: string;
  /** Efficiency rating 1..5 (relative, qualitative). */
  eff: number;
  /** Short efficiency label (e.g. "High", "Ground-set"). */
  effL: string;
  mission: MissionKey[];
  /** Long-form parameter detail rendered in the card. */
  params: Record<string, string>;
  pros: string[];
  cons: string[];
  /** One-line "use when". */
  use: string;
  /** One-line "avoid when". */
  no: string;
}

export interface Mission {
  key: MissionKey;
  short: string;
  label: string;
  color: string;
}
