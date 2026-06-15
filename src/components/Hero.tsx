import Legend from './Legend';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <header className={styles.hero}>
      <div className="wrap">
        <div className={styles.stamp}>
          FIELD REFERENCE · HF WIRE
          <br />
          compiled for <b>SA0KAM</b> · <b>SO5KM</b>
        </div>

        <p className={styles.eyebrow}>Resonant &amp; Terminated HF Wire Antennas</p>
        <h1 className={styles.h1}>
          The Wire Antenna
          <br />
          <span className={styles.thin}>Configuration Atlas</span>
        </h1>
        <p className={styles.lede}>
          Every practical resonant wire antenna, drawn to a common schematic language and scored on the
          parameters that actually decide a deployment: geometry, polarization, takeoff angle, footprint,
          bandwidth, efficiency, and mission. Plus the honest terminated traveling-wave designs, flagged for
          their deliberate loss.
        </p>

        <div className={styles.notes}>
          <div className={styles.note}>
            <h4>Takeoff angle is mostly height</h4>
            <p>
              For any <em>horizontal</em> antenna the dominant elevation angle is set by height in
              wavelengths, not the wire shape. Under ~0.25&nbsp;λ high it fires near-vertical (NVIS); near
              ½&nbsp;λ it drops to ~25–35°; at 1&nbsp;λ+ it gets low-angle. Verticals over decent ground keep a
              low angle regardless. Read the takeoff column as &ldquo;at sensible height for the stated
              mission.&rdquo;
            </p>
          </div>
          <div className={styles.note}>
            <h4>Resonant ≠ random wire + ATU</h4>
            <p>
              A center-fed doublet on open-wire line with a balanced tuner is efficient — line loss stays low
              even at high SWR. That is <em>not</em> the same as an end-fed random wire worked against a poor
              ground through a T-match, where the counterpoise and matcher burn power. The doublet family is
              included; lossy single-wire-vs-ground setups are not.
            </p>
          </div>
        </div>

        <Legend />
      </div>
    </header>
  );
}
