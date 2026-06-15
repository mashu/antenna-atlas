'use client';

import styles from './FilterChips.module.css';

export interface ChipOption<T extends string> {
  value: T;
  label: string;
  /** Accent colour for the active state (defaults to the trace amber). */
  color?: string;
}

interface Props<T extends string> {
  label: string;
  options: ChipOption<T>[];
  active: T[];
  onToggle: (value: T) => void;
}

export default function FilterChips<T extends string>({ label, options, active, onToggle }: Props<T>) {
  return (
    <div className={styles.group}>
      <span className={styles.label}>{label}</span>
      {options.map((opt) => {
        const on = active.includes(opt.value);
        const style = on && opt.color ? { background: opt.color, borderColor: opt.color } : undefined;
        return (
          <button
            key={opt.value}
            type="button"
            className={`${styles.chip} ${on ? styles.on : ''}`}
            style={style}
            aria-pressed={on}
            onClick={() => onToggle(opt.value)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
