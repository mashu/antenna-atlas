import type { MissionKey } from '@/types';
import { MISSION_MAP } from '@/data/missions';
import styles from './MissionTag.module.css';

export default function MissionTag({ mission }: { mission: MissionKey }) {
  const m = MISSION_MAP[mission];
  return (
    <span className={styles.tag} style={{ background: m.color }} title={m.label}>
      {m.short}
    </span>
  );
}

export function MissionTags({ missions }: { missions: MissionKey[] }) {
  return (
    <>
      {missions.map((m) => (
        <MissionTag key={m} mission={m} />
      ))}
    </>
  );
}
