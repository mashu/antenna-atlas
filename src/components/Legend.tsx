import styles from './Legend.module.css';

/** Small key explaining the schematic symbols used in every diagram. */
export default function Legend() {
  return (
    <div className={styles.legend} aria-label="Schematic symbol legend">
      <span className={styles.label}>Schematic key</span>

      <span className={styles.item}>
        <svg width="34" height="14" viewBox="0 0 34 14">
          <line className="a-wire" x1="2" y1="7" x2="32" y2="7" />
        </svg>
        radiating wire
      </span>

      <span className={styles.item}>
        <svg width="20" height="14" viewBox="0 0 20 14">
          <circle className="a-feed" cx="10" cy="7" r="3.6" />
        </svg>
        feedpoint
      </span>

      <span className={styles.item}>
        <svg width="20" height="14" viewBox="0 0 20 14">
          <line className="a-feedline" x1="10" y1="1" x2="10" y2="13" />
        </svg>
        feedline / coax
      </span>

      <span className={styles.item}>
        <svg width="20" height="16" viewBox="0 0 20 16">
          <line className="a-mast" x1="10" y1="2" x2="10" y2="15" />
        </svg>
        support / mast
      </span>

      <span className={styles.item}>
        <svg width="34" height="16" viewBox="0 0 34 16">
          <line className="a-gnd" x1="2" y1="6" x2="32" y2="6" />
          <line className="a-tick" x1="8" y1="6" x2="4" y2="11" />
          <line className="a-tick" x1="16" y1="6" x2="12" y2="11" />
          <line className="a-tick" x1="24" y1="6" x2="20" y2="11" />
        </svg>
        earth / radials
      </span>

      <span className={styles.item}>
        <svg width="24" height="14" viewBox="0 0 24 14">
          <rect className="a-res" x="4" y="3" width="16" height="8" />
        </svg>
        terminating R
      </span>

      <span className={styles.item}>
        <svg width="26" height="14" viewBox="0 0 26 14">
          <line className="a-dir" x1="2" y1="7" x2="20" y2="7" />
          <polygon className="a-head" points="24,7 18,4 18,10" />
        </svg>
        main lobe dir.
      </span>
    </div>
  );
}
