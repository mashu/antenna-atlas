import type { Mission, MissionKey } from '@/types';

/** Mission tags with their display label and accent colour. */
export const MISSIONS: Mission[] = [
  { key: 'dx', short: 'DX', label: 'DX / low-angle', color: '#4fd1c5' },
  { key: 'reg', short: 'REG', label: 'Regional', color: '#7bc96f' },
  { key: 'nvis', short: 'NVIS', label: 'NVIS', color: '#b08bdb' },
  { key: 'port', short: 'PORT', label: 'Portable', color: '#f2a93b' },
  { key: 'multi', short: 'MULTI', label: 'Multiband', color: '#6aa6f0' },
  { key: 'gain', short: 'GAIN', label: 'Gain / beam', color: '#f07b54' },
  { key: 'rx', short: 'RX', label: 'RX only', color: '#8b98a5' },
];

export const MISSION_MAP: Record<MissionKey, Mission> = MISSIONS.reduce(
  (acc, m) => {
    acc[m.key] = m;
    return acc;
  },
  {} as Record<MissionKey, Mission>,
);
