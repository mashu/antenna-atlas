import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <p className={styles.note}>
          <b>On the efficiency bars.</b> They are a relative, qualitative read — not a measured number. A
          full mark means a resonant, low-loss antenna; an amber-then-red drop flags designs that trade
          signal for bandwidth or convenience (a terminating resistor, a poor radial field, a receive-only
          wire). The terminated traveling-wave family (rhombic, V-beam, Beverage, T2FD) is shown in red on
          purpose: they work brilliantly for their mission while deliberately throwing away power.
        </p>
        <p className={styles.note}>
          <b>Numbers are nominal.</b> Real takeoff angles, gain, and feed impedances depend on height, ground,
          and surroundings. Model your specific build in NEC (EZNEC, 4nec2, xnec2c) before committing wire and
          coax — every figure here is a starting point, not a promise.
        </p>
        <p className={styles.sig}>73 — build, measure, iterate.</p>
      </div>
    </footer>
  );
}
