import { Check, Trash2 } from 'lucide-react';
import { Todo } from '@/types';
import clsx from 'clsx';
import styles from './TodoItem.module.css';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className={styles.item}>
      <button
        onClick={() => onToggle(todo.id)}
        className={clsx(styles.checkbox, todo.completed && styles.checked)}
        aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
      >
        {todo.completed && <Check size={16} />}
      </button>

      <span className={clsx(styles.text, todo.completed && styles.completed)}>
        {todo.text}
      </span>

      <button
        onClick={() => onDelete(todo.id)}
        className={styles.deleteButton}
        aria-label="Delete todo"
      >
        <Trash2 size={18} />
      </button>
    </li>
  );
}