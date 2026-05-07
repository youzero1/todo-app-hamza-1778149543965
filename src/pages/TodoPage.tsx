import { useState } from 'react';
import TodoList from '@/components/TodoList';
import TodoInput from '@/components/TodoInput';
import TodoFilters from '@/components/TodoFilters';
import { useTodos } from '@/hooks/useTodos';
import { FilterType } from '@/types';
import styles from './TodoPage.module.css';

export default function TodoPage() {
  const [filter, setFilter] = useState<FilterType>('all');
  const { todos, addTodo, toggleTodo, deleteTodo, clearCompleted } = useTodos();

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter((todo) => !todo.completed).length;

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <header className={styles.header}>
          <h1 className={styles.title}>Todo App</h1>
          <p className={styles.subtitle}>Organize your tasks efficiently</p>
        </header>

        <div className={styles.content}>
          <TodoInput onAdd={addTodo} />

          {todos.length > 0 && (
            <>
              <TodoFilters
                filter={filter}
                onFilterChange={setFilter}
                activeCount={activeCount}
                hasCompleted={todos.some((todo) => todo.completed)}
                onClearCompleted={clearCompleted}
              />

              <TodoList
                todos={filteredTodos}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            </>
          )}

          {todos.length === 0 && (
            <div className={styles.empty}>
              <p>No todos yet. Add one to get started!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}