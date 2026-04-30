import { CheckCircle2, Circle, ListTodo } from 'lucide-react';
import styles from './TodoStats.module.css';

type TodoStatsProps = {
  totalCount: number;
  activeCount: number;
  completedCount: number;
};

export default function TodoStats({ totalCount, activeCount, completedCount }: TodoStatsProps) {
  return (
    <div className={styles.stats}>
      <div className={styles.stat}>
        <ListTodo size={18} className={styles.iconAll} />
        <span className={styles.count}>{totalCount}</span>
        <span className={styles.label}>Total</span>
      </div>
      <div className={styles.divider} />
      <div className={styles.stat}>
        <Circle size={18} className={styles.iconActive} />
        <span className={styles.count}>{activeCount}</span>
        <span className={styles.label}>Active</span>
      </div>
      <div className={styles.divider} />
      <div className={styles.stat}>
        <CheckCircle2 size={18} className={styles.iconDone} />
        <span className={styles.count}>{completedCount}</span>
        <span className={styles.label}>Done</span>
      </div>
    </div>
  );
}
