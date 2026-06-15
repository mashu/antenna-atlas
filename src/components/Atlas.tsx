'use client';

import { useState } from 'react';
import type { Antenna } from '@/types';
import { useAntennaFilters } from '@/hooks/useAntennaFilters';
import Toolbar, { type View } from './Toolbar';
import Matrix from './Matrix';
import AntennaGrid from './AntennaGrid';
import styles from './Atlas.module.css';

export default function Atlas({ antennas }: { antennas: Antenna[] }) {
  const f = useAntennaFilters(antennas);
  const [view, setView] = useState<View>('cards');

  // From the matrix, jump to a card: switch to card view and scroll to it.
  const handleJump = (id: string) => {
    setView('cards');
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Re-apply :target so the highlight fires even on repeat clicks.
        if (window.location.hash !== `#${id}`) window.location.hash = id;
      }
    });
  };

  return (
    <>
      <Toolbar
        query={f.query}
        onQuery={f.setQuery}
        view={view}
        onView={setView}
        count={f.filtered.length}
        total={antennas.length}
        missions={f.missions}
        pols={f.pols}
        geos={f.geos}
        onToggleMission={f.toggleMission}
        onTogglePol={f.togglePol}
        onToggleGeo={f.toggleGeo}
      />

      <main className="wrap">
        {view === 'matrix' ? (
          <section className={styles.section}>
            <h2 className={styles.sectionHead}>Comparison matrix</h2>
            <p className={styles.sectionSub}>
              Click any column to sort; click an antenna name to jump to its card.
            </p>
            <Matrix
              antennas={f.filtered}
              sortKey={f.sortKey}
              sortDir={f.sortDir}
              onSort={f.toggleSort}
              onJump={handleJump}
            />
          </section>
        ) : (
          <AntennaGrid antennas={f.filtered} />
        )}
      </main>
    </>
  );
}
