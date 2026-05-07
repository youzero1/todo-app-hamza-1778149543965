import { FilterType } from '@/types';
import clsx from 'clsx';
import styles from './TodoFilters.module.css';

type TodoFiltersProps = {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  hasCompleted: boolean;
  onClearCompleted: () => void;
};

export default function TodoFilters({
  filter,
  onFilterChange,
  activeCount,
  hasCompleted,
  onClearCompleted,
}: TodoFiltersProps) {
  return (
    <div className={styles.container}>
      <div className={styles.filters}>
        <button
          onClick={() => onFilterChange('all')}
          className={clsx(styles.filterButton, filter === 'all' && styles.active)}
        >
          All
        </button>
        <button
          onClick={() => onFilterChange('active')}
          className={clsx(styles.filterButton, filter === 'active' && styles.active)}
        >
          Active
        </button>
        <button
          onClick={() => onFilterChange('completed')}
          className={clsx(styles.filterButton, filter === 'completed' && styles.active)}
        >
          Completed
        </button>
      </div>

      <div className={styles.info}>
        <span className={styles.count}>
          {activeCount} {activeCount === 1 ? 'item' : 'items'} left
        </span>
        {hasCompleted && (
          <button onClick={onClearCompleted} className={styles.clearButton}>
            Clear completed
          </button>
        )}
      </div>
    </div>
  );
}