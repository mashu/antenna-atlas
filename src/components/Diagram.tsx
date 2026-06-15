import { DIAGRAMS } from '@/data/diagrams';
import styles from './Diagram.module.css';

export default function Diagram({ dia, title }: { dia: string; title?: string }) {
  const inner = DIAGRAMS[dia] ?? '';
  return (
    <svg
      className={styles.svg}
      viewBox="0 0 280 160"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={title ? `${title} schematic` : 'antenna schematic'}
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  );
}
