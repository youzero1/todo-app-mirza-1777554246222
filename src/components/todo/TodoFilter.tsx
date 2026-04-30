import clsx from 'clsx';
import { FilterType } from '@/types/index';
import styles from './TodoFilter.module.css';

type TodoFilterProps = {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
};

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export default function TodoFilter({ filter, onFilterChange }: TodoFilterProps) {
  return (
    <div className={styles.filter}>
      {FILTERS.map(f => (
        <button
          key={f.value}
          className={clsx(styles.btn, filter === f.value && styles.active)}
          onClick={() => onFilterChange(f.value)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
