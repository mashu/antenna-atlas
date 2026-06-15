import styles from './EfficiencyBar.module.css';

export default function EfficiencyBar({ value, warn = false }: { value: number; warn?: boolean }) {
  return (
    <span className={`${styles.bar} ${warn ? styles.warn : ''}`} aria-label={`efficiency ${value} of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <i key={i} className={i <= value ? styles.fill : ''} />
      ))}
    </span>
  );
}
